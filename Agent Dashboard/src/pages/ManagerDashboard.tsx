import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  AlertTriangle,
  Banknote,
  CheckCircle2,
  Clock,
  FileCheck2,
  ShieldAlert,
  UserCog,
  XCircle,
} from "lucide-react";
import {
  appendAuditLog,
  assignComplaintOwner,
  AuditLogEntry,
  availableAgents,
  Complaint,
  createRefundRequest,
  extractAmountFromText,
  getAuditLogs,
  getComplaintAssignments,
  getComplaintStatus,
  getRefundRequests,
  getStoredComplaints,
  PayoutMethod,
  processRefundDecision,
  RefundRequest,
} from "@/data/mockData";
import { getAuthSession } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";

const payoutMethods: PayoutMethod[] = [
  "Instant UPI Reversal",
  "NEFT / IMPS Account Credit",
  "Credit Card Chargeback",
  "Provisional Fraud Credit",
];

type ManagerTab = "refunds" | "escalations" | "audit";

const formatInr = (amount: number) =>
  `₹${amount.toLocaleString("en-IN")}`;

const ManagerDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const session = getAuthSession();

  const [activeTab, setActiveTab] = useState<ManagerTab>("refunds");
  const [complaints] = useState<Complaint[]>(() => getStoredComplaints());
  const [refundRequests, setRefundRequests] = useState<RefundRequest[]>(() => getRefundRequests());
  const [assignments, setAssignments] = useState<Record<string, string>>(() => getComplaintAssignments());
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(() => getAuditLogs());

  // Approval / Rejection dialog state
  const [selectedRefund, setSelectedRefund] = useState<RefundRequest | null>(null);
  const [decisionMode, setDecisionMode] = useState<"Approved" | "Rejected">("Approved");
  const [payoutMethod, setPayoutMethod] = useState<PayoutMethod>("Instant UPI Reversal");
  const [reviewNote, setReviewNote] = useState("");

  // Direct refund modal state
  const [directModalOpen, setDirectModalOpen] = useState(false);
  const [directComplaintId, setDirectComplaintId] = useState<string>(complaints[0]?.id ?? "");
  const [directAmount, setDirectAmount] = useState<string>(() =>
    String(extractAmountFromText(complaints[0]?.unmaskedText ?? "") || 5000)
  );
  const [directPayout, setDirectPayout] = useState<PayoutMethod>("Instant UPI Reversal");
  const [directNote, setDirectNote] = useState("Manager-authorized direct refund disbursement.");

  const pendingRefunds = useMemo(
    () => refundRequests.filter((r) => r.status === "Pending"),
    [refundRequests]
  );
  const processedRefunds = useMemo(
    () => refundRequests.filter((r) => r.status !== "Pending"),
    [refundRequests]
  );

  const pendingTotalAmount = useMemo(
    () => pendingRefunds.reduce((sum, r) => sum + r.amount, 0),
    [pendingRefunds]
  );

  const disbursedRefunds = useMemo(
    () => refundRequests.filter((r) => r.status === "Approved"),
    [refundRequests]
  );
  const disbursedTotalAmount = useMemo(
    () => disbursedRefunds.reduce((sum, r) => sum + r.amount, 0),
    [disbursedRefunds]
  );

  const escalatedComplaints = useMemo(
    () =>
      complaints.filter(
        (c) => c.rbiRisk === "High" || c.severity === "Critical" || c.slaHoursLeft < 4
      ),
    [complaints]
  );

  const openDecisionDialog = (req: RefundRequest, mode: "Approved" | "Rejected") => {
    setSelectedRefund(req);
    setDecisionMode(mode);
    setPayoutMethod(
      req.category === "Credit Card"
        ? "Credit Card Chargeback"
        : req.category === "Fraud"
        ? "Provisional Fraud Credit"
        : req.category === "UPI"
        ? "Instant UPI Reversal"
        : "NEFT / IMPS Account Credit"
    );
    setReviewNote(
      mode === "Approved"
        ? "Verified RBI compliance & approved refund payout."
        : "Insufficient transaction discrepancy evidence."
    );
  };

  const handleConfirmDecision = () => {
    if (!selectedRefund) return;
    const reviewer = `${session.name}${session.userId ? ` (${session.userId})` : ""}`;
    const updated = processRefundDecision({
      requestId: selectedRefund.id,
      decision: decisionMode,
      reviewedBy: reviewer,
      payoutMethod: decisionMode === "Approved" ? payoutMethod : undefined,
      reviewNote: reviewNote.trim() || (decisionMode === "Approved" ? "Approved by Manager" : "Rejected by Manager"),
    });

    if (updated) {
      appendAuditLog({
        actorName: session.name,
        actorRole: "manager",
        action: decisionMode === "Approved" ? "Approved & Issued Refund" : "Rejected Refund Request",
        complaintId: updated.complaintId,
        details:
          decisionMode === "Approved"
            ? `Issued ${formatInr(updated.amount)} via ${updated.payoutMethod} (${updated.id}).`
            : `Rejected ${formatInr(updated.amount)} request (${updated.id}): ${updated.reviewNote}`,
      });
      setRefundRequests(getRefundRequests());
      setAuditLogs(getAuditLogs());
      toast({
        title: decisionMode === "Approved" ? "Refund Issued Successfully" : "Refund Request Rejected",
        description:
          decisionMode === "Approved"
            ? `${formatInr(updated.amount)} disbursed to ${updated.customerName} (${updated.complaintId}) via ${updated.payoutMethod}.`
            : `Request ${updated.id} for ${updated.customerName} was marked Rejected.`,
      });
    }
    setSelectedRefund(null);
  };

  const handleDirectComplaintSelect = (complaintId: string) => {
    setDirectComplaintId(complaintId);
    const found = complaints.find((c) => c.id === complaintId);
    const detected = found ? extractAmountFromText(found.unmaskedText) : 0;
    setDirectAmount(String(detected || 5000));
  };

  const handleIssueDirectRefund = (e: React.FormEvent) => {
    e.preventDefault();
    const target = complaints.find((c) => c.id === directComplaintId);
    const numericAmount = Number(directAmount);
    if (!target || !Number.isFinite(numericAmount) || numericAmount <= 0) {
      toast({
        title: "Invalid Refund Details",
        description: "Select a valid complaint and enter a positive refund amount.",
        variant: "destructive",
      });
      return;
    }

    const actorLabel = `${session.name}${session.userId ? ` (${session.userId})` : ""}`;
    const created = createRefundRequest({
      complaint: target,
      amount: numericAmount,
      reason: directNote.trim() || "Direct manager refund authorization",
      requestedBy: actorLabel,
      autoApprove: {
        payoutMethod: directPayout,
        reviewedBy: actorLabel,
        reviewNote: directNote.trim() || "Direct manager refund authorization",
      },
    });

    appendAuditLog({
      actorName: session.name,
      actorRole: "manager",
      action: "Issued Direct Manager Refund",
      complaintId: target.id,
      details: `Disbursed ${formatInr(numericAmount)} to ${target.customerName} via ${directPayout} (${created.id}).`,
    });

    setRefundRequests(getRefundRequests());
    setAuditLogs(getAuditLogs());
    setDirectModalOpen(false);
    toast({
      title: "Direct Refund Disbursed",
      description: `${formatInr(numericAmount)} credited for ${target.customerName} (${target.id}).`,
    });
  };

  const handleReassign = (complaintId: string, newOwner: string) => {
    assignComplaintOwner(complaintId, newOwner);
    appendAuditLog({
      actorName: session.name,
      actorRole: "manager",
      action: "Reassigned Complaint Owner",
      complaintId,
      details: `Assigned to ${newOwner}.`,
    });
    setAssignments(getComplaintAssignments());
    setAuditLogs(getAuditLogs());
    toast({
      title: "Complaint Reassigned",
      description: `${complaintId} assigned to ${newOwner}`,
    });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-foreground">Manager Operations Console</h2>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-500/15 text-amber-700 border border-amber-500/30">
              Manager Authority
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            Authorize & disburse customer refunds, oversee RBI high-risk escalations, and reassign tickets
          </p>
        </div>

        <button
          onClick={() => setDirectModalOpen(true)}
          className="px-4 py-2 rounded-lg bg-primary text-primary-foreground font-semibold text-xs flex items-center gap-2 hover:opacity-90 transition-opacity self-start sm:self-auto shadow-sm"
        >
          <Banknote className="h-4 w-4" />
          Issue Direct Refund
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-card border border-border rounded-xl p-5 card-hover">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
              Pending Refund Approvals
            </span>
            <Clock className="h-4 w-4 text-warning" />
          </div>
          <p className="text-2xl font-bold text-warning">{pendingRefunds.length}</p>
          <p className="text-xs text-muted-foreground mt-1">
            Total awaiting sign-off: <span className="font-semibold text-foreground">{formatInr(pendingTotalAmount)}</span>
          </p>
        </div>

        <div className="bg-card border border-border rounded-xl p-5 card-hover">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
              Refunds Disbursed
            </span>
            <CheckCircle2 className="h-4 w-4 text-success" />
          </div>
          <p className="text-2xl font-bold text-success">{formatInr(disbursedTotalAmount)}</p>
          <p className="text-xs text-muted-foreground mt-1">
            {disbursedRefunds.length} approved payout{disbursedRefunds.length === 1 ? "" : "s"}
          </p>
        </div>

        <div className="bg-card border border-border rounded-xl p-5 card-hover">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
              Escalated / High RBI Risk
            </span>
            <ShieldAlert className="h-4 w-4 text-critical" />
          </div>
          <p className="text-2xl font-bold text-critical">{escalatedComplaints.length}</p>
          <p className="text-xs text-muted-foreground mt-1">Requires supervisory SLA tracking</p>
        </div>

        <div className="bg-card border border-border rounded-xl p-5 card-hover">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
              Manager Audit Events
            </span>
            <FileCheck2 className="h-4 w-4 text-primary" />
          </div>
          <p className="text-2xl font-bold text-primary">{auditLogs.length}</p>
          <p className="text-xs text-muted-foreground mt-1">Logged authorization actions</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-border pb-2">
        <button
          onClick={() => setActiveTab("refunds")}
          className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
            activeTab === "refunds"
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground hover:bg-secondary"
          }`}
        >
          Refund Approvals ({pendingRefunds.length} Pending)
        </button>
        <button
          onClick={() => setActiveTab("escalations")}
          className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
            activeTab === "escalations"
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground hover:bg-secondary"
          }`}
        >
          Escalations & Assignments ({escalatedComplaints.length})
        </button>
        <button
          onClick={() => setActiveTab("audit")}
          className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
            activeTab === "audit"
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground hover:bg-secondary"
          }`}
        >
          Audit Trail ({auditLogs.length})
        </button>
      </div>

      {/* Tab 1: Refund Approvals */}
      {activeTab === "refunds" && (
        <div className="space-y-6">
          <div className="bg-card border border-border rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-foreground">
                  Pending Refund Requests (Agent-Escalated)
                </h3>
                <p className="text-xs text-muted-foreground">
                  Agents can flag and submit refund claims, but only Managers can authorize disbursement.
                </p>
              </div>
            </div>

            {pendingRefunds.length === 0 ? (
              <div className="text-center py-8 text-sm text-muted-foreground border border-dashed border-border rounded-lg">
                No pending refund approvals. All queued requests have been processed.
              </div>
            ) : (
              <div className="space-y-3">
                {pendingRefunds.map((req) => (
                  <div
                    key={req.id}
                    className="border border-border rounded-lg p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-background/50"
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-primary">{req.id}</span>
                        <button
                          onClick={() => navigate(`/complaints/${req.complaintId}`)}
                          className="font-mono text-xs underline text-foreground hover:text-primary"
                        >
                          {req.complaintId}
                        </button>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-secondary text-foreground">
                          {req.category}
                        </span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-warning/15 text-warning">
                          Pending Approval
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-foreground">
                        {req.customerName}{" "}
                        <span className="text-xs font-normal text-muted-foreground">
                          ({req.accountNumber})
                        </span>
                      </p>
                      <p className="text-xs text-muted-foreground">{req.reason}</p>
                      <p className="text-[11px] text-muted-foreground">
                        Requested by <span className="font-medium text-foreground">{req.requestedBy}</span> ·{" "}
                        {req.requestedAt}
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center gap-3 shrink-0">
                      <div className="text-left sm:text-right mr-2">
                        <span className="text-[11px] text-muted-foreground block">Refund Amount</span>
                        <span className="text-lg font-bold text-foreground">{formatInr(req.amount)}</span>
                      </div>
                      <button
                        onClick={() => openDecisionDialog(req, "Approved")}
                        className="px-3.5 py-2 rounded-lg bg-success text-primary-foreground text-xs font-semibold hover:opacity-90 transition-opacity flex items-center gap-1.5"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Approve & Issue Refund
                      </button>
                      <button
                        onClick={() => openDecisionDialog(req, "Rejected")}
                        className="px-3.5 py-2 rounded-lg border border-critical/40 text-critical text-xs font-semibold hover:bg-critical/10 transition-colors flex items-center gap-1.5"
                      >
                        <XCircle className="h-3.5 w-3.5" />
                        Reject
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Processed Refunds History */}
          <div className="bg-card border border-border rounded-xl p-5 space-y-3">
            <h3 className="text-sm font-semibold text-foreground">Processed Refund Decisions</h3>
            {processedRefunds.length === 0 ? (
              <p className="text-xs text-muted-foreground">No processed refunds yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="text-muted-foreground uppercase tracking-wider border-b border-border">
                      <th className="text-left py-2.5 pr-3">Refund ID</th>
                      <th className="text-left py-2.5 pr-3">Complaint</th>
                      <th className="text-left py-2.5 pr-3">Customer</th>
                      <th className="text-left py-2.5 pr-3">Amount</th>
                      <th className="text-left py-2.5 pr-3">Status</th>
                      <th className="text-left py-2.5 pr-3">Payout / Note</th>
                      <th className="text-left py-2.5">Authorized By</th>
                    </tr>
                  </thead>
                  <tbody>
                    {processedRefunds.map((req) => (
                      <tr key={req.id} className="border-b border-border/50 last:border-0">
                        <td className="py-2.5 pr-3 font-mono font-semibold text-foreground">{req.id}</td>
                        <td className="py-2.5 pr-3">
                          <button
                            onClick={() => navigate(`/complaints/${req.complaintId}`)}
                            className="font-mono text-primary hover:underline"
                          >
                            {req.complaintId}
                          </button>
                        </td>
                        <td className="py-2.5 pr-3 font-medium text-foreground">{req.customerName}</td>
                        <td className="py-2.5 pr-3 font-semibold text-foreground">{formatInr(req.amount)}</td>
                        <td className="py-2.5 pr-3">
                          <span
                            className={`px-2 py-0.5 rounded-full font-semibold ${
                              req.status === "Approved"
                                ? "bg-success/15 text-success"
                                : "bg-critical/15 text-critical"
                            }`}
                          >
                            {req.status}
                          </span>
                        </td>
                        <td className="py-2.5 pr-3 text-muted-foreground">
                          {req.payoutMethod ? `${req.payoutMethod} · ` : ""}
                          {req.reviewNote}
                        </td>
                        <td className="py-2.5 text-muted-foreground">
                          {req.reviewedBy} ({req.reviewedAt})
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 2: Escalations & Agent Assignment */}
      {activeTab === "escalations" && (
        <div className="bg-card border border-border rounded-xl p-5 space-y-4">
          <div>
            <h3 className="text-sm font-semibold text-foreground">
              Critical & High RBI Risk Complaints
            </h3>
            <p className="text-xs text-muted-foreground">
              Reassign tickets across agents or inspect Complaint DNA for immediate intervention.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="text-muted-foreground uppercase tracking-wider border-b border-border">
                  <th className="text-left py-2.5 pr-3">ID</th>
                  <th className="text-left py-2.5 pr-3">Customer</th>
                  <th className="text-left py-2.5 pr-3">Issue</th>
                  <th className="text-left py-2.5 pr-3">RBI Risk</th>
                  <th className="text-left py-2.5 pr-3">SLA Left</th>
                  <th className="text-left py-2.5 pr-3">Status</th>
                  <th className="text-left py-2.5 pr-3">Assigned Owner</th>
                  <th className="text-left py-2.5">Actions</th>
                </tr>
              </thead>
              <tbody>
                {escalatedComplaints.map((c) => {
                  const status = getComplaintStatus(c);
                  const owner = assignments[c.id] || availableAgents[0];
                  return (
                    <tr key={c.id} className="border-b border-border/50 last:border-0">
                      <td className="py-3 pr-3 font-mono text-primary font-semibold">{c.id}</td>
                      <td className="py-3 pr-3 font-medium text-foreground">{c.customerName}</td>
                      <td className="py-3 pr-3 text-muted-foreground">{c.complaintType}</td>
                      <td className="py-3 pr-3">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-semibold ${
                            c.rbiRisk === "High"
                              ? "bg-critical/15 text-critical"
                              : "bg-warning/15 text-warning"
                          }`}
                        >
                          <AlertTriangle className="h-3 w-3" />
                          {c.rbiRisk}
                        </span>
                      </td>
                      <td className="py-3 pr-3 font-semibold text-critical">
                        {c.slaHoursLeft < 1
                          ? `${Math.round(c.slaHoursLeft * 60)}m`
                          : `${c.slaHoursLeft.toFixed(1)}h`}
                      </td>
                      <td className="py-3 pr-3 text-foreground">{status}</td>
                      <td className="py-3 pr-3">
                        <div className="flex items-center gap-1.5">
                          <UserCog className="h-3.5 w-3.5 text-muted-foreground" />
                          <select
                            value={owner}
                            onChange={(e) => handleReassign(c.id, e.target.value)}
                            className="bg-background border border-border rounded px-2 py-1 text-xs text-foreground"
                          >
                            {availableAgents.map((ag) => (
                              <option key={ag} value={ag}>
                                {ag}
                              </option>
                            ))}
                          </select>
                        </div>
                      </td>
                      <td className="py-3">
                        <button
                          onClick={() => navigate(`/complaints/${c.id}`)}
                          className="text-primary hover:underline font-semibold"
                        >
                          Inspect
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 3: Audit Trail */}
      {activeTab === "audit" && (
        <div className="bg-card border border-border rounded-xl p-5 space-y-4">
          <h3 className="text-sm font-semibold text-foreground">Authorization & Escalation Audit Log</h3>
          <div className="space-y-2.5">
            {auditLogs.map((entry) => (
              <div
                key={entry.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-lg border border-border bg-background/40 text-xs"
              >
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-muted-foreground">{entry.id}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase ${
                        entry.actorRole === "manager"
                          ? "bg-amber-500/15 text-amber-700"
                          : "bg-primary/15 text-primary"
                      }`}
                    >
                      {entry.actorRole}
                    </span>
                    <span className="font-semibold text-foreground">{entry.action}</span>
                    <button
                      onClick={() => navigate(`/complaints/${entry.complaintId}`)}
                      className="font-mono text-primary hover:underline"
                    >
                      {entry.complaintId}
                    </button>
                  </div>
                  <p className="text-muted-foreground">{entry.details}</p>
                </div>
                <div className="text-muted-foreground shrink-0">
                  {entry.actorName} · {entry.timestamp}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Refund Approval/Rejection Modal */}
      {selectedRefund && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <h3 className="text-base font-bold text-foreground">
              {decisionMode === "Approved"
                ? "Authorize & Issue Refund"
                : "Reject Refund Request"}
            </h3>
            <div className="text-xs space-y-1 bg-secondary/50 p-3 rounded-lg">
              <p>
                <span className="text-muted-foreground">Request:</span>{" "}
                <span className="font-mono font-semibold">{selectedRefund.id}</span> ({selectedRefund.complaintId})
              </p>
              <p>
                <span className="text-muted-foreground">Customer:</span>{" "}
                <span className="font-semibold">{selectedRefund.customerName}</span> ({selectedRefund.accountNumber})
              </p>
              <p>
                <span className="text-muted-foreground">Amount:</span>{" "}
                <span className="font-bold text-foreground">{formatInr(selectedRefund.amount)}</span>
              </p>
            </div>

            {decisionMode === "Approved" && (
              <div>
                <label className="text-xs font-medium text-foreground block mb-1">
                  Disbursement Method
                </label>
                <select
                  value={payoutMethod}
                  onChange={(e) => setPayoutMethod(e.target.value as PayoutMethod)}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm text-foreground"
                >
                  {payoutMethods.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label className="text-xs font-medium text-foreground block mb-1">
                Manager Authorization Note
              </label>
              <textarea
                rows={3}
                value={reviewNote}
                onChange={(e) => setReviewNote(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm text-foreground resize-none"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setSelectedRefund(null)}
                className="px-4 py-2 rounded-lg border border-border text-xs font-medium text-muted-foreground hover:text-foreground"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDecision}
                className={`px-4 py-2 rounded-lg text-xs font-semibold text-primary-foreground ${
                  decisionMode === "Approved" ? "bg-success" : "bg-critical"
                }`}
              >
                {decisionMode === "Approved" ? "Confirm & Disburse" : "Confirm Rejection"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Direct Refund Modal */}
      {directModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form
            onSubmit={handleIssueDirectRefund}
            className="bg-card border border-border rounded-xl max-w-md w-full p-6 space-y-4 shadow-xl"
          >
            <h3 className="text-base font-bold text-foreground">Issue Direct Manager Refund</h3>
            <p className="text-xs text-muted-foreground">
              Directly disburse a refund on any complaint without an agent pre-request.
            </p>

            <div>
              <label className="text-xs font-medium text-foreground block mb-1">Complaint</label>
              <select
                value={directComplaintId}
                onChange={(e) => handleDirectComplaintSelect(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm text-foreground"
              >
                {complaints.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.id} — {c.customerName} ({c.complaintType})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-medium text-foreground block mb-1">Refund Amount (₹)</label>
              <input
                type="number"
                min={1}
                value={directAmount}
                onChange={(e) => setDirectAmount(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm text-foreground"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-foreground block mb-1">Payout Method</label>
              <select
                value={directPayout}
                onChange={(e) => setDirectPayout(e.target.value as PayoutMethod)}
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm text-foreground"
              >
                {payoutMethods.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-medium text-foreground block mb-1">Authorization Reason</label>
              <textarea
                rows={2}
                value={directNote}
                onChange={(e) => setDirectNote(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm text-foreground resize-none"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setDirectModalOpen(false)}
                className="px-4 py-2 rounded-lg border border-border text-xs font-medium text-muted-foreground hover:text-foreground"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:opacity-90"
              >
                Authorize & Disburse
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default ManagerDashboard;
