import { useState } from "react";
import { Eye, EyeOff, Shield, Pill, Lock, Mail, ChevronDown } from "lucide-react";

interface LoginProps {
  onLogin: (role: string) => void;
}

const roles = [
  { value: "admin", label: "System Administrator" },
  { value: "manager", label: "Branch Manager" },
  { value: "pharmacist", label: "Pharmacist" },
  { value: "sales", label: "Sales Executive" },
  { value: "accounts", label: "Accounts Officer" },
  { value: "warehouse", label: "Warehouse Manager" },
];

export function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState("admin@nrtpharma.com");
  const [password, setPassword] = useState("password");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [selectedRole, setSelectedRole] = useState("admin");
  const [roleOpen, setRoleOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [forgotPassword, setForgotPassword] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotSent, setForgotSent] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLogin(selectedRole);
    }, 1200);
  };

  const handleForgot = (e: React.FormEvent) => {
    e.preventDefault();
    setForgotSent(true);
  };

  const selectedRoleLabel = roles.find((r) => r.value === selectedRole)?.label;

  return (
    <div className="min-h-screen flex" style={{ background: "linear-gradient(135deg, #0c1b3a 0%, #162d5e 50%, #0891b2 100%)" }}>
      {/* Left branding panel */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 p-16 text-white">
        <div>
          <div className="flex items-center gap-3 mb-16">
            <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center border border-white/20">
              <Pill className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-white" style={{ fontSize: "20px", fontWeight: 700, letterSpacing: "-0.02em" }}>NRT Pharma ERP</div>
              <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)", fontWeight: 400 }}>Enterprise Edition v4.2</div>
            </div>
          </div>
          <h1 style={{ fontSize: "42px", fontWeight: 700, lineHeight: 1.15, letterSpacing: "-0.03em", marginBottom: "20px" }}>
            Pharmaceutical<br />Business Operating<br />System
          </h1>
          <p style={{ fontSize: "16px", color: "rgba(255,255,255,0.65)", lineHeight: 1.7, maxWidth: "380px" }}>
            Complete end-to-end management for pharmaceutical distributors, wholesalers, hospitals, and pharmacy chains.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: "Medicines Tracked", value: "3,892" },
            { label: "Daily Transactions", value: "1,240+" },
            { label: "Uptime SLA", value: "99.9%" },
          ].map((stat) => (
            <div key={stat.label} className="rounded-xl p-4" style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}>
              <div style={{ fontSize: "22px", fontWeight: 700 }}>{stat.value}</div>
              <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)", marginTop: "2px" }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right login panel */}
      <div className="flex flex-1 items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="rounded-2xl p-8 shadow-2xl" style={{ background: "#ffffff" }}>
            {/* Mobile logo */}
            <div className="flex lg:hidden items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: "#0c1b3a" }}>
                <Pill className="w-5 h-5 text-white" />
              </div>
              <div style={{ fontSize: "16px", fontWeight: 700, color: "#0c1b3a" }}>NRT Pharma ERP</div>
            </div>

            {!forgotPassword ? (
              <>
                <div className="mb-8">
                  <h2 style={{ fontSize: "24px", fontWeight: 700, color: "#0f1c35", letterSpacing: "-0.02em" }}>Welcome back</h2>
                  <p style={{ fontSize: "14px", color: "#64748b", marginTop: "4px" }}>Sign in to your workspace</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-5">
                  {/* Role selector */}
                  <div>
                    <label style={{ fontSize: "13px", fontWeight: 600, color: "#374151", display: "block", marginBottom: "6px" }}>Access Role</label>
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => setRoleOpen(!roleOpen)}
                        className="w-full flex items-center justify-between px-4 py-3 rounded-lg border text-left transition-all"
                        style={{ background: "#f8fafc", border: "1.5px solid #e2e8f0", color: "#0f1c35", fontSize: "14px" }}
                      >
                        <span>{selectedRoleLabel}</span>
                        <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${roleOpen ? "rotate-180" : ""}`} />
                      </button>
                      {roleOpen && (
                        <div className="absolute top-full left-0 right-0 mt-1 rounded-lg shadow-xl z-50 overflow-hidden" style={{ background: "#ffffff", border: "1px solid #e2e8f0" }}>
                          {roles.map((role) => (
                            <button
                              key={role.value}
                              type="button"
                              onClick={() => { setSelectedRole(role.value); setRoleOpen(false); }}
                              className="w-full text-left px-4 py-2.5 hover:bg-blue-50 transition-colors"
                              style={{ fontSize: "14px", color: selectedRole === role.value ? "#1d5fdb" : "#374151", fontWeight: selectedRole === role.value ? 600 : 400 }}
                            >
                              {role.label}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label style={{ fontSize: "13px", fontWeight: 600, color: "#374151", display: "block", marginBottom: "6px" }}>Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "#94a3b8" }} />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 rounded-lg outline-none transition-all"
                        style={{ background: "#f8fafc", border: "1.5px solid #e2e8f0", fontSize: "14px", color: "#0f1c35" }}
                        placeholder="your@email.com"
                        required
                        onFocus={(e) => (e.target.style.borderColor = "#1d5fdb")}
                        onBlur={(e) => (e.target.style.borderColor = "#e2e8f0")}
                      />
                    </div>
                  </div>

                  {/* Password */}
                  <div>
                    <label style={{ fontSize: "13px", fontWeight: 600, color: "#374151", display: "block", marginBottom: "6px" }}>Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "#94a3b8" }} />
                      <input
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full pl-10 pr-12 py-3 rounded-lg outline-none transition-all"
                        style={{ background: "#f8fafc", border: "1.5px solid #e2e8f0", fontSize: "14px", color: "#0f1c35" }}
                        placeholder="••••••••"
                        required
                        onFocus={(e) => (e.target.style.borderColor = "#1d5fdb")}
                        onBlur={(e) => (e.target.style.borderColor = "#e2e8f0")}
                      />
                      <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: "#94a3b8" }}>
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={remember}
                        onChange={(e) => setRemember(e.target.checked)}
                        className="w-4 h-4 rounded"
                        style={{ accentColor: "#1d5fdb" }}
                      />
                      <span style={{ fontSize: "13px", color: "#64748b" }}>Remember me</span>
                    </label>
                    <button type="button" onClick={() => setForgotPassword(true)} style={{ fontSize: "13px", color: "#1d5fdb", fontWeight: 500 }}>
                      Forgot password?
                    </button>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 rounded-lg flex items-center justify-center gap-2 transition-all"
                    style={{ background: loading ? "#93c5fd" : "#1d5fdb", color: "#ffffff", fontSize: "14px", fontWeight: 600, cursor: loading ? "not-allowed" : "pointer" }}
                  >
                    {loading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Authenticating...
                      </>
                    ) : (
                      <>
                        <Shield className="w-4 h-4" />
                        Sign In Securely
                      </>
                    )}
                  </button>
                </form>

                <div className="mt-6 pt-6 flex items-center gap-2" style={{ borderTop: "1px solid #f1f5f9" }}>
                  <Shield className="w-3.5 h-3.5" style={{ color: "#22c55e" }} />
                  <span style={{ fontSize: "12px", color: "#94a3b8" }}>256-bit SSL encryption · SOC 2 Type II certified · HIPAA compliant</span>
                </div>
              </>
            ) : (
              <>
                <button onClick={() => { setForgotPassword(false); setForgotSent(false); }} style={{ fontSize: "13px", color: "#1d5fdb", marginBottom: "24px", fontWeight: 500 }}>
                  ← Back to login
                </button>
                <h2 style={{ fontSize: "22px", fontWeight: 700, color: "#0f1c35" }}>Reset Password</h2>
                <p style={{ fontSize: "14px", color: "#64748b", marginTop: "4px", marginBottom: "24px" }}>Enter your email to receive reset instructions.</p>
                {forgotSent ? (
                  <div className="rounded-lg p-4 text-center" style={{ background: "#f0fdf4", border: "1px solid #bbf7d0" }}>
                    <div style={{ fontSize: "14px", color: "#16a34a", fontWeight: 500 }}>✓ Reset link sent to {forgotEmail}</div>
                    <div style={{ fontSize: "13px", color: "#64748b", marginTop: "4px" }}>Check your inbox and spam folder.</div>
                  </div>
                ) : (
                  <form onSubmit={handleForgot} className="space-y-4">
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "#94a3b8" }} />
                      <input
                        type="email"
                        value={forgotEmail}
                        onChange={(e) => setForgotEmail(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 rounded-lg outline-none"
                        style={{ background: "#f8fafc", border: "1.5px solid #e2e8f0", fontSize: "14px" }}
                        placeholder="your@email.com"
                        required
                      />
                    </div>
                    <button type="submit" className="w-full py-3 rounded-lg" style={{ background: "#1d5fdb", color: "#ffffff", fontSize: "14px", fontWeight: 600 }}>
                      Send Reset Link
                    </button>
                  </form>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
