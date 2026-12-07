export interface Complaint {
  id: string;
  customerName: string;
  accountNumber: string;
  branch: string;
  pastComplaints: number;
  complaintType: string;
  category: string;
  severity: "Critical" | "Medium" | "Low";
  sentiment: "Very Angry" | "Angry" | "Neutral" | "Satisfied";
  priority: number;
  rootCause: string;
  rbiRisk: "High" | "Medium" | "None";
  duplicateCount: number;
  slaHoursLeft: number;
  channel: "Email" | "Phone" | "App" | "Branch" | "Web";
  timestamp: string;
  timeAgo: string;
  unmaskedText: string;
  aiDraftReply: string;
  similarPast: { id: string; description: string; resolutionTime: string }[];
}

export const complaints: Complaint[] = [
  {
    id: "CMP-2024-0847",
    customerName: "Rajesh Kumar",
    accountNumber: "****4521",
    branch: "Mumbai - Andheri West",
    pastComplaints: 2,
    complaintType: "UPI Payment Failed",
    category: "UPI",
    severity: "Critical",
    sentiment: "Very Angry",
    priority: 9,
    rootCause: "UPI server timeout during peak hours causing debit without credit to beneficiary",
    rbiRisk: "High",
    duplicateCount: 47,
    slaHoursLeft: 1.5,
    channel: "App",
    timestamp: "2024-12-15 14:32",
    timeAgo: "23 min ago",
    unmaskedText: "I made a UPI payment of ₹15,000 to Suresh Mehta from my account but the money was debited and not received by the beneficiary. Transaction ID TXN9834521. This happened at 8:15 PM yesterday. I need my money back immediately, this is extremely frustrating. I have been waiting since last night.",
    aiDraftReply: "Dear Rajesh Kumar,\n\nWe sincerely apologize for the inconvenience caused regarding your UPI transaction of ₹15,000 (TXN9834521). We understand how frustrating this must be.\n\nWe have initiated a reversal for the debited amount. The ₹15,000 will be credited back to your account ending ****4521 within 24-48 hours.\n\nIf you do not receive the refund within this timeframe, please contact us immediately.\n\nWarm regards,\nCustomer Support Team",
    similarPast: [
      { id: "CMP-2024-0721", description: "UPI debit without credit — ₹8,500 reversed in 24hrs", resolutionTime: "18 hrs" },
      { id: "CMP-2024-0698", description: "UPI timeout failure — ₹12,000 auto-reversed", resolutionTime: "6 hrs" },
    ],
  },
  {
    id: "CMP-2024-0846",
    customerName: "Priya Sharma",
    accountNumber: "****7832",
    branch: "Delhi - Connaught Place",
    pastComplaints: 0,
    complaintType: "Credit Card Overcharge",
    category: "Credit Card",
    severity: "Medium",
    sentiment: "Angry",
    priority: 7,
    rootCause: "Duplicate transaction posted by merchant POS terminal",
    rbiRisk: "None",
    duplicateCount: 5,
    slaHoursLeft: 18,
    channel: "Phone",
    timestamp: "2024-12-15 13:10",
    timeAgo: "1 hr ago",
    unmaskedText: "I was charged ₹3,200 twice at Reliance Digital on 12th December. My credit card ending 7832 shows two identical transactions. I only made one purchase. Please reverse the duplicate charge immediately.",
    aiDraftReply: "Dear Priya Sharma,\n\nThank you for bringing this to our attention. We have identified the duplicate charge of ₹3,200 on your credit card ending ****7832.\n\nWe are initiating a reversal for the duplicate transaction. The credit will reflect in your next billing statement.\n\nWe apologize for the inconvenience.\n\nWarm regards,\nCustomer Support Team",
    similarPast: [
      { id: "CMP-2024-0612", description: "Duplicate POS charge — ₹5,100 reversed in 3 days", resolutionTime: "72 hrs" },
    ],
  },
  {
    id: "CMP-2024-0845",
    customerName: "Amit Patel",
    accountNumber: "****9156",
    branch: "Bangalore - Koramangala",
    pastComplaints: 5,
    complaintType: "Net Banking Login Failed",
    category: "NetBanking",
    severity: "Medium",
    sentiment: "Neutral",
    priority: 5,
    rootCause: "OTP delivery failure from telecom provider during maintenance window",
    rbiRisk: "None",
    duplicateCount: 12,
    slaHoursLeft: 36,
    channel: "Web",
    timestamp: "2024-12-15 11:45",
    timeAgo: "3 hrs ago",
    unmaskedText: "I am unable to log into my net banking account since this morning. The OTP is not being delivered to my registered mobile number 98XXX-XX156. I have tried multiple times. I need to make an urgent NEFT transfer of ₹25,000.",
    aiDraftReply: "Dear Amit Patel,\n\nWe understand the urgency of your situation. The OTP delivery issue has been identified and our team is working with the telecom provider to resolve it.\n\nAs an interim solution, you can use our mobile banking app for your NEFT transfer of ₹25,000. Alternatively, please visit your nearest branch in Koramangala for immediate assistance.\n\nWe apologize for the inconvenience.\n\nWarm regards,\nCustomer Support Team",
    similarPast: [
      { id: "CMP-2024-0801", description: "OTP not received — resolved after telecom fix", resolutionTime: "4 hrs" },
      { id: "CMP-2024-0788", description: "Login OTP failure — alternate auth provided", resolutionTime: "2 hrs" },
    ],
  },
  {
    id: "CMP-2024-0844",
    customerName: "Sneha Reddy",
    accountNumber: "****3287",
    branch: "Mumbai - Bandra",
    pastComplaints: 1,
    complaintType: "ATM Card Blocked",
    category: "Debit/ATM",
    severity: "Critical",
    sentiment: "Very Angry",
    priority: 8,
    rootCause: "Card blocked after system upgrade migration failed to update card status",
    rbiRisk: "Medium",
    duplicateCount: 23,
    slaHoursLeft: 0.5,
    channel: "Branch",
    timestamp: "2024-12-15 09:20",
    timeAgo: "5 hrs ago",
    unmaskedText: "My ATM card has been blocked since the bank did some upgrade last week. I went to the Bandra branch twice and they keep saying it will be resolved in 24 hours but nothing has happened. I have ₹45,000 stuck and I cannot withdraw any money. This is unacceptable.",
    aiDraftReply: "Dear Sneha Reddy,\n\nWe deeply apologize for the extended inconvenience with your ATM card ending ****3287. We understand this has been extremely frustrating.\n\nWe have escalated your case on priority. Your card will be unblocked within the next 2 hours. As immediate relief, we are enabling emergency cash withdrawal at Bandra branch — please visit with your ID proof.\n\nWe sincerely apologize for the delay.\n\nWarm regards,\nCustomer Support Team",
    similarPast: [
      { id: "CMP-2024-0810", description: "ATM card blocked post-upgrade — unblocked remotely", resolutionTime: "8 hrs" },
      { id: "CMP-2024-0805", description: "Card blocked after migration — new card issued", resolutionTime: "48 hrs" },
    ],
  },
  {
    id: "CMP-2024-0843",
    customerName: "Mohammed Irfan",
    accountNumber: "****6743",
    branch: "Delhi - Karol Bagh",
    pastComplaints: 0,
    complaintType: "Loan EMI Discrepancy",
    category: "Loans",
    severity: "Medium",
    sentiment: "Angry",
    priority: 6,
    rootCause: "Interest rate change not reflected in EMI calculation after repo rate revision",
    rbiRisk: "High",
    duplicateCount: 8,
    slaHoursLeft: 22,
    channel: "Email",
    timestamp: "2024-12-15 10:05",
    timeAgo: "4 hrs ago",
    unmaskedText: "My home loan EMI was supposed to decrease after the recent repo rate cut but my December EMI of ₹32,500 is the same as before. The new EMI should be ₹31,200 as per the revised rate. Account number ending 6743. Please correct this and refund the excess amount of ₹1,300.",
    aiDraftReply: "Dear Mohammed Irfan,\n\nThank you for bringing this to our attention. You are correct — the revised repo rate should have been reflected in your December EMI.\n\nWe are correcting your EMI to ₹31,200 effective immediately. The excess amount of ₹1,300 from December will be adjusted in your January EMI.\n\nWe apologize for the oversight.\n\nWarm regards,\nCustomer Support Team",
    similarPast: [
      { id: "CMP-2024-0756", description: "EMI not updated after rate cut — corrected in next cycle", resolutionTime: "48 hrs" },
    ],
  },
  {
    id: "CMP-2024-0842",
    customerName: "Kavitha Nair",
    accountNumber: "****1098",
    branch: "Bangalore - Whitefield",
    pastComplaints: 3,
    complaintType: "KYC Update Rejection",
    category: "KYC",
    severity: "Low",
    sentiment: "Neutral",
    priority: 3,
    rootCause: "Aadhaar address mismatch with bank records due to recent address change",
    rbiRisk: "None",
    duplicateCount: 3,
    slaHoursLeft: 72,
    channel: "App",
    timestamp: "2024-12-15 08:30",
    timeAgo: "6 hrs ago",
    unmaskedText: "I submitted my KYC update through the mobile app on 10th December with my new Aadhaar card but it was rejected. The reason shown is 'address mismatch'. I recently moved to Whitefield and updated my Aadhaar but the bank still has my old Indiranagar address.",
    aiDraftReply: "Dear Kavitha Nair,\n\nThank you for updating your KYC details. The rejection occurred because your bank records still have your previous Indiranagar address.\n\nPlease visit the Whitefield branch with your updated Aadhaar card and a utility bill as address proof. Our staff will update your records and complete the KYC verification on the spot.\n\nWe apologize for the inconvenience.\n\nWarm regards,\nCustomer Support Team",
    similarPast: [
      { id: "CMP-2024-0690", description: "KYC rejection due to address mismatch — resolved at branch", resolutionTime: "24 hrs" },
    ],
  },
  {
    id: "CMP-2024-0841",
    customerName: "Vikram Singh",
    accountNumber: "****5412",
    branch: "Mumbai - Lower Parel",
    pastComplaints: 1,
    complaintType: "Unauthorized Transaction",
    category: "Fraud",
    severity: "Critical",
    sentiment: "Very Angry",
    priority: 10,
    rootCause: "Card credentials compromised via phishing link — unauthorized POS transaction",
    rbiRisk: "High",
    duplicateCount: 2,
    slaHoursLeft: 0.8,
    channel: "Phone",
    timestamp: "2024-12-15 14:50",
    timeAgo: "12 min ago",
    unmaskedText: "There is an unauthorized transaction of ₹48,700 on my debit card ending 5412 at a store in Hyderabad. I am in Mumbai and I have the card with me. I did not make this transaction. Someone has stolen my card details. Block my card immediately and refund my money.",
    aiDraftReply: "Dear Vikram Singh,\n\nWe take this matter very seriously. Your debit card ending ****5412 has been immediately blocked to prevent any further unauthorized transactions.\n\nWe have flagged the ₹48,700 transaction for investigation. As per RBI guidelines, you are protected against unauthorized transactions reported within 3 days. The provisional credit will be processed within 10 working days.\n\nA dedicated fraud investigation officer will contact you within 24 hours.\n\nWarm regards,\nFraud Resolution Team",
    similarPast: [
      { id: "CMP-2024-0830", description: "Unauthorized POS transaction — ₹22,000 refunded after investigation", resolutionTime: "7 days" },
      { id: "CMP-2024-0815", description: "Card skimming fraud — ₹35,000 reversed under zero liability", resolutionTime: "10 days" },
    ],
  },
  {
    id: "CMP-2024-0840",
    customerName: "Ananya Desai",
    accountNumber: "****8765",
    branch: "Delhi - Dwarka",
    pastComplaints: 0,
    complaintType: "UPI Payment Failed",
    category: "UPI",
    severity: "Medium",
    sentiment: "Angry",
    priority: 6,
    rootCause: "Beneficiary bank server downtime causing transaction failure",
    rbiRisk: "None",
    duplicateCount: 47,
    slaHoursLeft: 28,
    channel: "App",
    timestamp: "2024-12-15 12:15",
    timeAgo: "2 hrs ago",
    unmaskedText: "I tried to send ₹5,000 via UPI to my landlord Deepak Verma but the transaction failed and ₹5,000 was debited from my account ending 8765. I need this money urgently for rent payment. Reference number UPI2024121587650.",
    aiDraftReply: "Dear Ananya Desai,\n\nWe apologize for the failed UPI transaction of ₹5,000 (Ref: UPI2024121587650). The transaction failed due to a temporary issue at the beneficiary's bank.\n\nThe ₹5,000 will be automatically reversed to your account ending ****8765 within 24 hours. If the reversal does not occur, please contact us and we will expedite it.\n\nWarm regards,\nCustomer Support Team",
    similarPast: [
      { id: "CMP-2024-0821", description: "UPI failure — auto-reversed in 12 hours", resolutionTime: "12 hrs" },
    ],
  },
  {
    id: "CMP-2024-0839",
    customerName: "Ravi Shankar",
    accountNumber: "****2345",
    branch: "Bangalore - MG Road",
    pastComplaints: 4,
    complaintType: "Credit Card Annual Fee",
    category: "Credit Card",
    severity: "Low",
    sentiment: "Neutral",
    priority: 2,
    rootCause: "Annual fee charged as per card terms — customer requests waiver",
    rbiRisk: "None",
    duplicateCount: 0,
    slaHoursLeft: 96,
    channel: "Email",
    timestamp: "2024-12-14 16:00",
    timeAgo: "23 hrs ago",
    unmaskedText: "I see an annual fee of ₹500 charged on my credit card ending 2345. I have been a loyal customer for 6 years and spend over ₹2 lakh annually. I request a waiver of this fee as I have always paid my bills on time.",
    aiDraftReply: "Dear Ravi Shankar,\n\nThank you for being a valued customer for 6 years. We appreciate your loyalty and excellent payment history.\n\nWe are happy to waive the annual fee of ₹500 on your credit card ending ****2345. The reversal will reflect in your next statement.\n\nThank you for banking with us.\n\nWarm regards,\nCustomer Support Team",
    similarPast: [
      { id: "CMP-2024-0600", description: "Annual fee waiver request — approved for premium customer", resolutionTime: "24 hrs" },
    ],
  },
  {
    id: "CMP-2024-0838",
    customerName: "Deepika Joshi",
    accountNumber: "****4190",
    branch: "Mumbai - Powai",
    pastComplaints: 0,
    complaintType: "UPI Payment Failed",
    category: "UPI",
    severity: "Critical",
    sentiment: "Very Angry",
    priority: 9,
    rootCause: "Payment gateway timeout during peak evening hours",
    rbiRisk: "High",
    duplicateCount: 47,
    slaHoursLeft: 1.2,
    channel: "Phone",
    timestamp: "2024-12-15 14:45",
    timeAgo: "17 min ago",
    unmaskedText: "I transferred ₹28,000 via UPI to vendor Manoj Traders for business supplies. The amount was debited from my account 4190 but the vendor has not received it. This is the second time this week this has happened. I am losing business because of your bank's incompetence.",
    aiDraftReply: "Dear Deepika Joshi,\n\nWe sincerely apologize for the repeated UPI transaction issues. We understand the impact this has on your business.\n\nYour transaction of ₹28,000 to Manoj Traders has been escalated on priority. We are processing an immediate reversal to your account ending ****4190.\n\nA dedicated relationship manager will be assigned to your account to ensure this does not happen again.\n\nWarm regards,\nCustomer Support Team",
    similarPast: [
      { id: "CMP-2024-0835", description: "Repeat UPI failure — ₹18,000 reversed, account flagged for monitoring", resolutionTime: "4 hrs" },
      { id: "CMP-2024-0720", description: "UPI peak hour failure — ₹10,000 reversed", resolutionTime: "8 hrs" },
    ],
  },
  {
    id: "CMP-2024-0837",
    customerName: "Arjun Malhotra",
    accountNumber: "****7721",
    branch: "Delhi - Saket",
    pastComplaints: 2,
    complaintType: "ATM Cash Not Dispensed",
    category: "Debit/ATM",
    severity: "Medium",
    sentiment: "Angry",
    priority: 7,
    rootCause: "ATM mechanical jam — cash not dispensed but account debited",
    rbiRisk: "None",
    duplicateCount: 4,
    slaHoursLeft: 14,
    channel: "Branch",
    timestamp: "2024-12-15 11:00",
    timeAgo: "3 hrs ago",
    unmaskedText: "I tried to withdraw ₹10,000 from the ATM at Saket Select City Mall. The machine made noises but did not dispense cash. My account ending 7721 has been debited ₹10,000. ATM reference number ATM20241215-7721.",
    aiDraftReply: "Dear Arjun Malhotra,\n\nWe apologize for the ATM malfunction at Saket Select City Mall. We have verified the failed dispensation (Ref: ATM20241215-7721).\n\nThe ₹10,000 will be credited back to your account ending ****7721 within 5 working days as per RBI guidelines. We are also reporting this ATM for maintenance.\n\nWarm regards,\nCustomer Support Team",
    similarPast: [
      { id: "CMP-2024-0780", description: "ATM non-dispensation — ₹5,000 reversed in 3 days", resolutionTime: "72 hrs" },
    ],
  },
  {
    id: "CMP-2024-0836",
    customerName: "Sunita Agarwal",
    accountNumber: "****6089",
    branch: "Bangalore - Jayanagar",
    pastComplaints: 1,
    complaintType: "Fixed Deposit Early Withdrawal",
    category: "Loans",
    severity: "Low",
    sentiment: "Satisfied",
    priority: 2,
    rootCause: "Customer requesting premature FD closure — penalty clarification needed",
    rbiRisk: "None",
    duplicateCount: 0,
    slaHoursLeft: 120,
    channel: "Email",
    timestamp: "2024-12-14 09:30",
    timeAgo: "1 day ago",
    unmaskedText: "I would like to prematurely close my fixed deposit of ₹2,00,000 (FD number FD-2024-6089). I understand there may be a penalty. Please let me know the exact penalty amount and the net amount I will receive.",
    aiDraftReply: "Dear Sunita Agarwal,\n\nThank you for reaching out regarding your fixed deposit FD-2024-6089 of ₹2,00,000.\n\nThe premature closure penalty is 1% of the applicable interest rate. Based on current rates, you would receive approximately ₹2,08,400 after deducting the penalty.\n\nWould you like to proceed with the closure? You can confirm via email or visit the Jayanagar branch.\n\nWarm regards,\nCustomer Support Team",
    similarPast: [
      { id: "CMP-2024-0550", description: "FD premature closure — processed within 48 hours", resolutionTime: "48 hrs" },
    ],
  },
];

export const duplicateClusters = [
  {
    id: "cluster-1",
    title: "UPI payment failed, money debited",
    count: 47,
    similarity: 94,
    severity: "Critical" as const,
  },
  {
    id: "cluster-2",
    title: "ATM card not working after upgrade",
    count: 23,
    similarity: 89,
    severity: "Medium" as const,
  },
  {
    id: "cluster-3",
    title: "Net banking login OTP not received",
    count: 12,
    similarity: 91,
    severity: "Medium" as const,
  },
];

export const analyticsData = {
  dailyVolume: [
    { day: "Mon", complaints: 112 },
    { day: "Tue", complaints: 98 },
    { day: "Wed", complaints: 134 },
    { day: "Thu", complaints: 121 },
    { day: "Fri", complaints: 156 },
    { day: "Sat", complaints: 89 },
    { day: "Sun", complaints: 137 },
  ],
  categories: [
    { name: "UPI", value: 43 },
    { name: "Loans", value: 21 },
    { name: "Card Issues", value: 18 },
    { name: "KYC", value: 11 },
    { name: "Others", value: 7 },
  ],
  sentimentTrend: [
    { day: "Mon", angry: 45, neutral: 67 },
    { day: "Tue", angry: 38, neutral: 60 },
    { day: "Wed", angry: 52, neutral: 82 },
    { day: "Thu", angry: 48, neutral: 73 },
    { day: "Fri", angry: 61, neutral: 95 },
    { day: "Sat", angry: 30, neutral: 59 },
    { day: "Sun", angry: 55, neutral: 82 },
  ],
  slaPerformance: [
    { name: "On Time", value: 87, color: "hsl(142, 71%, 45%)" },
    { name: "Near Breach", value: 9, color: "hsl(25, 95%, 53%)" },
    { name: "Breached", value: 4, color: "hsl(0, 84%, 60%)" },
  ],
};

export const getStoredComplaints = (): Complaint[] => {
  try {
    const custom = localStorage.getItem("resolveiq_custom_complaints");
    if (custom) {
      const parsed: Complaint[] = JSON.parse(custom);
      return [...parsed, ...complaints];
    }
  } catch (e) {
    // Ignore error
  }
  return complaints;
};

export const saveCustomComplaint = (newComplaint: Complaint) => {
  try {
    const existing = localStorage.getItem("resolveiq_custom_complaints");
    const list: Complaint[] = existing ? JSON.parse(existing) : [];
    localStorage.setItem("resolveiq_custom_complaints", JSON.stringify([newComplaint, ...list]));
  } catch (e) {
    // Ignore error
  }
};

export type ComplaintStatus = "Open" | "In Progress" | "Seen" | "Resolved";

export type RefundStatus = "Pending" | "Approved" | "Rejected";

export type PayoutMethod =
  | "Instant UPI Reversal"
  | "NEFT / IMPS Account Credit"
  | "Credit Card Chargeback"
  | "Provisional Fraud Credit";

export interface RefundRequest {
  id: string;
  complaintId: string;
  customerName: string;
  accountNumber: string;
  category: string;
  amount: number;
  reason: string;
  requestedBy: string;
  requestedAt: string;
  status: RefundStatus;
  payoutMethod?: PayoutMethod;
  reviewedBy?: string;
  reviewedAt?: string;
  reviewNote?: string;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  actorName: string;
  actorRole: "agent" | "manager";
  action: string;
  complaintId: string;
  details: string;
}

export const defaultComplaintStatusMap: Record<string, ComplaintStatus> = {
  "CMP-2024-0847": "Open",
  "CMP-2024-0846": "In Progress",
  "CMP-2024-0845": "Seen",
  "CMP-2024-0844": "Open",
  "CMP-2024-0843": "In Progress",
  "CMP-2024-0842": "Resolved",
  "CMP-2024-0841": "Open",
  "CMP-2024-0840": "In Progress",
  "CMP-2024-0839": "Resolved",
  "CMP-2024-0838": "Open",
  "CMP-2024-0837": "Seen",
  "CMP-2024-0836": "Resolved",
};

export const initialRefundRequests: RefundRequest[] = [
  {
    id: "RFD-2024-104",
    complaintId: "CMP-2024-0847",
    customerName: "Rajesh Kumar",
    accountNumber: "****4521",
    category: "UPI",
    amount: 15000,
    reason: "UPI debit without beneficiary credit (TXN9834521); RBI T+1 reversal SLA at 1.5 hrs remaining.",
    requestedBy: "Ananya Verma (AGT-014)",
    requestedAt: "2024-12-15 14:40",
    status: "Pending",
  },
  {
    id: "RFD-2024-103",
    complaintId: "CMP-2024-0841",
    customerName: "Vikram Singh",
    accountNumber: "****5412",
    category: "Fraud",
    amount: 48700,
    reason: "Zero-liability unauthorized POS debit reported within 3 days; requires Manager provisional credit approval.",
    requestedBy: "Rohan Mehta (AGT-008)",
    requestedAt: "2024-12-15 14:55",
    status: "Pending",
  },
  {
    id: "RFD-2024-102",
    complaintId: "CMP-2024-0838",
    customerName: "Deepika Joshi",
    accountNumber: "****4190",
    category: "UPI",
    amount: 28000,
    reason: "Repeat peak-hour UPI failure for merchant payment; high customer churn & RBI escalation risk.",
    requestedBy: "Priya Nair (AGT-003)",
    requestedAt: "2024-12-15 14:50",
    status: "Pending",
  },
  {
    id: "RFD-2024-101",
    complaintId: "CMP-2024-0843",
    customerName: "Mohammed Irfan",
    accountNumber: "****6743",
    category: "Loans",
    amount: 1300,
    reason: "Excess EMI debited after repo rate revision; refund/adjustment requires Manager sign-off.",
    requestedBy: "Ananya Verma (AGT-014)",
    requestedAt: "2024-12-15 11:20",
    status: "Pending",
  },
  {
    id: "RFD-2024-099",
    complaintId: "CMP-2024-0839",
    customerName: "Ravi Shankar",
    accountNumber: "****2345",
    category: "Credit Card",
    amount: 500,
    reason: "Annual fee waiver reversal approved for 6-year loyal cardholder.",
    requestedBy: "Rohan Mehta (AGT-008)",
    requestedAt: "2024-12-14 16:30",
    status: "Approved",
    payoutMethod: "Credit Card Chargeback",
    reviewedBy: "Siddharth Rao (MGR-001)",
    reviewedAt: "2024-12-14 17:05",
    reviewNote: "Approved under loyalty retention policy.",
  },
];

const initialAuditLogs: AuditLogEntry[] = [
  {
    id: "AUD-9002",
    timestamp: "2024-12-15 14:55",
    actorName: "Rohan Mehta",
    actorRole: "agent",
    action: "Requested Manager Refund",
    complaintId: "CMP-2024-0841",
    details: "Submitted ₹48,700 provisional credit request for unauthorized POS fraud.",
  },
  {
    id: "AUD-9001",
    timestamp: "2024-12-14 17:05",
    actorName: "Siddharth Rao",
    actorRole: "manager",
    action: "Approved & Issued Refund",
    complaintId: "CMP-2024-0839",
    details: "Issued ₹500 via Credit Card Chargeback (RFD-2024-099).",
  },
];

export const availableAgents = [
  "Ananya Verma (AGT-014)",
  "Rohan Mehta (AGT-008)",
  "Priya Nair (AGT-003)",
  "Senior Escalation Desk (MGR-ESC)",
];

const defaultAssignments: Record<string, string> = {
  "CMP-2024-0847": "Ananya Verma (AGT-014)",
  "CMP-2024-0846": "Priya Nair (AGT-003)",
  "CMP-2024-0844": "Senior Escalation Desk (MGR-ESC)",
  "CMP-2024-0843": "Ananya Verma (AGT-014)",
  "CMP-2024-0841": "Rohan Mehta (AGT-008)",
  "CMP-2024-0838": "Priya Nair (AGT-003)",
};

const STORAGE = {
  statuses: "resolveiq_complaint_statuses",
  refunds: "resolveiq_refund_requests",
  assignments: "resolveiq_complaint_assignments",
  audit: "resolveiq_audit_log",
} as const;

export function extractAmountFromText(text: string): number {
  const match = text.match(/₹\s?([\d,]+(?:\.\d{1,2})?)/);
  if (!match) return 0;
  const parsed = Number(match[1].replace(/,/g, ""));
  return Number.isFinite(parsed) ? parsed : 0;
}

export function getComplaintStatusMap(): Record<string, ComplaintStatus> {
  try {
    const raw = localStorage.getItem(STORAGE.statuses);
    if (raw) {
      return { ...defaultComplaintStatusMap, ...JSON.parse(raw) };
    }
  } catch {
    // Ignore storage errors
  }
  return { ...defaultComplaintStatusMap };
}

export function getComplaintStatus(complaint: Complaint): ComplaintStatus {
  const map = getComplaintStatusMap();
  if (map[complaint.id]) return map[complaint.id];
  if (complaint.slaHoursLeft > 48) return "Resolved";
  if (complaint.slaHoursLeft > 24) return "Seen";
  if (complaint.slaHoursLeft > 4) return "In Progress";
  return "Open";
}

export function setComplaintStatus(complaintId: string, status: ComplaintStatus): void {
  try {
    const current = getComplaintStatusMap();
    localStorage.setItem(STORAGE.statuses, JSON.stringify({ ...current, [complaintId]: status }));
  } catch {
    // Ignore storage errors
  }
}

export function getRefundRequests(): RefundRequest[] {
  try {
    const raw = localStorage.getItem(STORAGE.refunds);
    if (raw) {
      return JSON.parse(raw) as RefundRequest[];
    }
  } catch {
    // Ignore storage errors
  }
  return initialRefundRequests;
}

function saveRefundRequests(requests: RefundRequest[]): void {
  try {
    localStorage.setItem(STORAGE.refunds, JSON.stringify(requests));
  } catch {
    // Ignore storage errors
  }
}

export function createRefundRequest(params: {
  complaint: Complaint;
  amount: number;
  reason: string;
  requestedBy: string;
  autoApprove?: {
    payoutMethod: PayoutMethod;
    reviewedBy: string;
    reviewNote: string;
  };
}): RefundRequest {
  const existing = getRefundRequests();
  const now = new Date().toISOString().slice(0, 16).replace("T", " ");
  const newReq: RefundRequest = {
    id: `RFD-${Date.now().toString().slice(-6)}`,
    complaintId: params.complaint.id,
    customerName: params.complaint.customerName,
    accountNumber: params.complaint.accountNumber,
    category: params.complaint.category,
    amount: params.amount,
    reason: params.reason,
    requestedBy: params.requestedBy,
    requestedAt: now,
    status: params.autoApprove ? "Approved" : "Pending",
    ...(params.autoApprove
      ? {
          payoutMethod: params.autoApprove.payoutMethod,
          reviewedBy: params.autoApprove.reviewedBy,
          reviewedAt: now,
          reviewNote: params.autoApprove.reviewNote,
        }
      : {}),
  };
  saveRefundRequests([newReq, ...existing]);
  return newReq;
}

export function processRefundDecision(params: {
  requestId: string;
  decision: "Approved" | "Rejected";
  reviewedBy: string;
  payoutMethod?: PayoutMethod;
  reviewNote: string;
}): RefundRequest | null {
  const requests = getRefundRequests();
  const now = new Date().toISOString().slice(0, 16).replace("T", " ");
  let updated: RefundRequest | null = null;
  const next = requests.map((req) => {
    if (req.id !== params.requestId) return req;
    updated = {
      ...req,
      status: params.decision,
      reviewedBy: params.reviewedBy,
      reviewedAt: now,
      reviewNote: params.reviewNote,
      payoutMethod: params.decision === "Approved" ? params.payoutMethod ?? "NEFT / IMPS Account Credit" : undefined,
    };
    return updated;
  });
  saveRefundRequests(next);
  if (updated && params.decision === "Approved") {
    setComplaintStatus((updated as RefundRequest).complaintId, "Resolved");
  }
  return updated;
}

export function getComplaintAssignments(): Record<string, string> {
  try {
    const raw = localStorage.getItem(STORAGE.assignments);
    if (raw) {
      return { ...defaultAssignments, ...JSON.parse(raw) };
    }
  } catch {
    // Ignore storage errors
  }
  return { ...defaultAssignments };
}

export function assignComplaintOwner(complaintId: string, assignee: string): void {
  try {
    const current = getComplaintAssignments();
    localStorage.setItem(STORAGE.assignments, JSON.stringify({ ...current, [complaintId]: assignee }));
  } catch {
    // Ignore storage errors
  }
}

export function getAuditLogs(): AuditLogEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE.audit);
    if (raw) {
      return JSON.parse(raw) as AuditLogEntry[];
    }
  } catch {
    // Ignore storage errors
  }
  return initialAuditLogs;
}

export function appendAuditLog(entry: Omit<AuditLogEntry, "id" | "timestamp">): AuditLogEntry {
  const existing = getAuditLogs();
  const nextEntry: AuditLogEntry = {
    ...entry,
    id: `AUD-${Date.now().toString().slice(-6)}`,
    timestamp: new Date().toISOString().slice(0, 16).replace("T", " "),
  };
  try {
    localStorage.setItem(STORAGE.audit, JSON.stringify([nextEntry, ...existing]));
  } catch {
    // Ignore storage errors
  }
  return nextEntry;
}

