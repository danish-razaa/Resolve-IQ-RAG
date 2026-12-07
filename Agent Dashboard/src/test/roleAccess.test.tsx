import { describe, it, expect, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { getAuthSession, inferRoleFromId, loginUser, logoutUser } from "@/lib/auth";
import {
  complaints,
  createRefundRequest,
  getAuditLogs,
  getComplaintStatus,
  getRefundRequests,
  processRefundDecision,
} from "@/data/mockData";
import App from "@/App";
import ComplaintDetail from "@/pages/ComplaintDetail";
import ManagerDashboard from "@/pages/ManagerDashboard";

const createMemoryStorage = (): Storage => {
  let store: Record<string, string> = {};
  return {
    get length() {
      return Object.keys(store).length;
    },
    clear() {
      store = {};
    },
    getItem(key: string) {
      return Object.prototype.hasOwnProperty.call(store, key) ? store[key] : null;
    },
    key(index: number) {
      return Object.keys(store)[index] ?? null;
    },
    removeItem(key: string) {
      delete store[key];
    },
    setItem(key: string, value: string) {
      store[key] = String(value);
    },
  };
};

const memoryStorage = createMemoryStorage();
Object.defineProperty(globalThis, "localStorage", { value: memoryStorage, configurable: true });
Object.defineProperty(window, "localStorage", { value: memoryStorage, configurable: true });

class MockResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}
Object.defineProperty(globalThis, "ResizeObserver", { value: MockResizeObserver, configurable: true });

describe("Role-based authentication & refund authorization", () => {
  beforeEach(() => {
    memoryStorage.clear();
  });

  it("infers manager and agent roles from IDs and persists session", () => {
    expect(inferRoleFromId("MGR-001")).toBe("manager");
    expect(inferRoleFromId("mgr_lead")).toBe("manager");
    expect(inferRoleFromId("AGT-014")).toBe("agent");
    expect(inferRoleFromId("EMP-99")).toBeNull();

    loginUser("Siddharth Rao", "MGR-001", "manager");
    const session = getAuthSession();
    expect(session.isLoggedIn).toBe(true);
    expect(session.role).toBe("manager");
    expect(session.userId).toBe("MGR-001");

    logoutUser();
    expect(getAuthSession().isLoggedIn).toBe(false);
  });

  it("routes manager login to Manager Console instead of Agent Dashboard", () => {
    window.history.pushState({}, "", "/login");
    render(<App />);

    fireEvent.change(screen.getByPlaceholderText(/e\.g\. Priya Sharma|e\.g\. Siddharth Rao/i), {
      target: { value: "Siddharth Rao" },
    });
    fireEvent.change(screen.getByPlaceholderText(/e\.g\. AGT-001|e\.g\. MGR-001/i), {
      target: { value: "MGR-001" },
    });

    fireEvent.click(screen.getByRole("button", { name: /Sign In as Manager/i }));
    expect(screen.getByText("Manager Operations Console")).toBeInTheDocument();
  });

  it("prevents agents from issuing direct refunds and lets them request manager approval", () => {
    loginUser("Priya Sharma", "AGT-001", "agent");

    render(
      <MemoryRouter initialEntries={["/complaints/CMP-2024-0840"]}>
        <Routes>
          <Route path="/complaints/:id" element={<ComplaintDetail />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText("Manager Duty Only")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Issue Refund Now/i })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Request Manager Refund Approval/i }));
    const created = getRefundRequests().find((r) => r.complaintId === "CMP-2024-0840");
    expect(created).toBeDefined();
    expect(created?.status).toBe("Pending");
  });

  it("allows managers to approve and issue refunds and resolves the complaint", () => {
    loginUser("Siddharth Rao", "MGR-001", "manager");
    const targetComplaint = complaints.find((c) => c.id === "CMP-2024-0840")!;

    createRefundRequest({
      complaint: targetComplaint,
      amount: 5000,
      reason: "UPI debit reversal",
      requestedBy: "Priya Sharma (AGT-001)",
    });

    render(
      <MemoryRouter initialEntries={["/manager"]}>
        <Routes>
          <Route path="/manager" element={<ManagerDashboard />} />
        </Routes>
      </MemoryRouter>
    );

    const approveButtons = screen.getAllByRole("button", { name: /Approve & Issue Refund/i });
    fireEvent.click(approveButtons[0]);
    fireEvent.click(screen.getByRole("button", { name: /Confirm & Disburse/i }));

    const updated = getRefundRequests().find((r) => r.complaintId === "CMP-2024-0840");
    expect(updated?.status).toBe("Approved");
    expect(getComplaintStatus(targetComplaint)).toBe("Resolved");
    expect(getAuditLogs()[0].action).toBe("Approved & Issued Refund");
  });

  it("redirects agents away from /manager and managers away from /", () => {
    loginUser("Priya Sharma", "AGT-001", "agent");
    window.history.pushState({}, "", "/manager");
    const { unmount } = render(<App />);
    expect(screen.getByText("Dashboard Overview")).toBeInTheDocument();
    expect(screen.queryByText("Manager Operations Console")).not.toBeInTheDocument();
    unmount();

    loginUser("Siddharth Rao", "MGR-001", "manager");
    window.history.pushState({}, "", "/");
    render(<App />);
    expect(screen.getByText("Manager Operations Console")).toBeInTheDocument();
    expect(screen.queryByText("Dashboard Overview")).not.toBeInTheDocument();
  });

  it("updates refund state cleanly via processRefundDecision", () => {
    const req = getRefundRequests()[0];
    const res = processRefundDecision({
      requestId: req.id,
      decision: "Rejected",
      reviewedBy: "Siddharth Rao (MGR-001)",
      reviewNote: "Duplicate request",
    });
    expect(res?.status).toBe("Rejected");
  });
});
