import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShieldCheck, UserCheck } from "lucide-react";
import { inferRoleFromId, loginUser, UserRole } from "@/lib/auth";

const LoginPage = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [id, setId] = useState("");
  const [role, setRole] = useState<UserRole>("agent");
  const [error, setError] = useState("");

  const handleIdChange = (value: string) => {
    setId(value);
    setError("");
    const inferred = inferRoleFromId(value);
    if (inferred) {
      setRole(inferred);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !id.trim()) {
      setError("Please fill in all fields");
      return;
    }

    const session = loginUser(name, id, role);
    navigate(session.role === "manager" ? "/manager" : "/");
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-card border border-border rounded-xl p-8 shadow-lg">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-foreground mb-1">
              Resolve<span className="text-primary">IQ</span>
            </h1>
            <p className="text-sm text-muted-foreground">
              {role === "manager" ? "Manager Portal — Sign In" : "Agent Portal — Sign In"}
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground block mb-1.5">Role</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setRole("agent")}
                  className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg border text-xs font-semibold transition-colors ${
                    role === "agent"
                      ? "bg-primary/10 border-primary text-primary"
                      : "bg-background border-border text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <UserCheck className="h-4 w-4" />
                  Support Agent
                </button>
                <button
                  type="button"
                  onClick={() => setRole("manager")}
                  className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg border text-xs font-semibold transition-colors ${
                    role === "manager"
                      ? "bg-amber-500/10 border-amber-500 text-amber-700"
                      : "bg-background border-border text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <ShieldCheck className="h-4 w-4" />
                  Manager
                </button>
              </div>
              <p className="text-[11px] text-muted-foreground mt-1.5">
                {role === "manager"
                  ? "Manager duty: Authorize & issue refunds, handle escalations, and reassign complaints."
                  : "Agent duty: Triage complaints, draft AI replies, and request manager refund approval."}
              </p>
            </div>

            <div>
              <label className="text-sm font-medium text-foreground block mb-1.5">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => { setName(e.target.value); setError(""); }}
                placeholder={role === "manager" ? "e.g. Siddharth Rao" : "e.g. Priya Sharma"}
                className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-foreground block mb-1.5">
                {role === "manager" ? "Manager ID" : "Agent ID"}
              </label>
              <input
                type="text"
                value={id}
                onChange={(e) => handleIdChange(e.target.value)}
                placeholder={role === "manager" ? "e.g. MGR-001" : "e.g. AGT-001"}
                className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
              />
              <p className="text-[11px] text-muted-foreground mt-1">
                Tip: IDs starting with <span className="font-mono">MGR-</span> automatically select the Manager role.
              </p>
            </div>

            {error && <p className="text-xs text-critical font-medium">{error}</p>}

            <button
              type="submit"
              className="w-full py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity"
            >
              {role === "manager" ? "Sign In as Manager" : "Sign In as Agent"}
            </button>
          </form>

          <p className="text-xs text-muted-foreground text-center mt-6">
            Role-based banking complaint & refund authorization system
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
