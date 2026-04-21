import { useState } from "react";

const purple = "#6C3EF5";
const purpleLight = "#EDE9FE";

const SCREENS = ["welcome", "login", "create", "settings"];

function FloatingInput({ label, type = "text", value, onChange, required }) {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ position: "relative", marginBottom: 18 }}>
      <label style={{
        position: "absolute", top: -9, left: 12,
        background: "#F7F7F8", padding: "0 4px",
        fontSize: 12, color: purple, fontWeight: 600, zIndex: 1,
      }}>
        {label}{required && <span style={{ color: "red" }}>*</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width: "100%", padding: "14px 12px",
          border: `1.5px solid ${focused ? purple : "#D1D5DB"}`,
          borderRadius: 8, fontSize: 14, color: "#374151",
          background: "transparent", outline: "none",
          boxSizing: "border-box", fontFamily: "'DM Sans', sans-serif",
          transition: "border-color 0.2s",
        }}
      />
    </div>
  );
}

function BottomNav({ screen, setScreen }) {
  const index = SCREENS.indexOf(screen);
  const total = SCREENS.length;
  const canPrev = index > 0;
  const canNext = index < total - 1;

  const btnStyle = (enabled) => ({
    background: "none", border: "none",
    cursor: enabled ? "pointer" : "not-allowed",
    padding: 6, opacity: enabled ? 1 : 0.3,
  });

  return (
    <div style={{
      borderTop: "1px solid #E5E7EB",
      padding: "12px 20px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      background: "#fff",
    }}>
      <button onClick={() => setScreen("welcome")} title="Home" style={btnStyle(true)}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
          stroke={screen === "welcome" ? purple : "#6B7280"}
          strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      </button>
      <button onClick={() => canPrev && setScreen(SCREENS[index - 1])} style={btnStyle(canPrev)}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
          stroke="#6B7280" strokeWidth="2.5" strokeLinecap="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>
      <span style={{ fontSize: 13, color: "#6B7280", fontWeight: 500 }}>
        {index + 1} of {total}
      </span>
      <button onClick={() => canNext && setScreen(SCREENS[index + 1])} style={btnStyle(canNext)}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
          stroke="#6B7280" strokeWidth="2.5" strokeLinecap="round">
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>
    </div>
  );
}

function WelcomeScreen({ onCreateAccount, onLogin }) {
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "40px 24px 40px" }}>
      <h1 style={{ fontSize: 30, fontWeight: 700, color: "#1A1A2E", margin: "0 0 10px" }}>
        Welcome to PopX
      </h1>
      <p style={{ fontSize: 15, color: "#6B7280", margin: "0 0 36px", lineHeight: 1.6 }}>
        Lorem ipsum dolor sit amet,<br />consectetur adipiscing elit,
      </p>
      <button onClick={onCreateAccount} style={{
        background: purple, color: "#fff", border: "none",
        borderRadius: 8, padding: "16px 0", fontSize: 15, fontWeight: 600,
        cursor: "pointer", width: "100%", marginBottom: 12,
        fontFamily: "'DM Sans', sans-serif",
      }}>
        Create Account
      </button>
      <button onClick={onLogin} style={{
        background: purpleLight, color: "#374151", border: "none",
        borderRadius: 8, padding: "16px 0", fontSize: 15, fontWeight: 600,
        cursor: "pointer", width: "100%",
        fontFamily: "'DM Sans', sans-serif",
      }}>
        Already Registered? Login
      </button>
    </div>
  );
}

function LoginScreen({ onLogin, onBack }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const active = email.trim() && password.trim();

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "40px 24px 32px" }}>
      <h1 style={{ fontSize: 26, fontWeight: 700, color: "#1A1A2E", margin: "0 0 10px", lineHeight: 1.25 }}>
        Signin to your<br />PopX account
      </h1>
      <p style={{ fontSize: 14, color: "#6B7280", margin: "0 0 32px", lineHeight: 1.6 }}>
        Lorem ipsum dolor sit amet,<br />consectetur adipiscing elit,
      </p>
      <FloatingInput label="Email Address" type="email" value={email} onChange={e => setEmail(e.target.value)} />
      <FloatingInput label="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
      <button
        onClick={() => active && onLogin()}
        style={{
          background: active ? purple : "#C4C4C4",
          color: "#fff", border: "none",
          borderRadius: 8, padding: "16px 0", fontSize: 15, fontWeight: 600,
          cursor: active ? "pointer" : "not-allowed", width: "100%", marginTop: 8,
          fontFamily: "'DM Sans', sans-serif", transition: "background 0.2s",
        }}
      >
        Login
      </button>
      <button onClick={onBack} style={{
        background: "none", border: "none", color: purple,
        fontSize: 13, marginTop: 20, cursor: "pointer",
        fontFamily: "'DM Sans', sans-serif",
      }}>
        ← Back to Welcome
      </button>
    </div>
  );
}

function CreateAccountScreen({ onSubmit, onBack }) {
  const [form, setForm] = useState({
    name: "", phone: "", email: "", password: "", company: "", agency: "yes",
  });
  const set = key => e => setForm(f => ({ ...f, [key]: e.target.value }));

  // All required fields must be filled
  const isValid = form.name.trim() && form.phone.trim() && form.email.trim() && form.password.trim();

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "40px 24px 32px", overflowY: "auto" }}>
      <h1 style={{ fontSize: 26, fontWeight: 700, color: "#1A1A2E", margin: "0 0 28px", lineHeight: 1.25 }}>
        Create your<br />PopX account
      </h1>
      <FloatingInput label="Full Name" value={form.name} onChange={set("name")} required />
      <FloatingInput label="Phone number" type="tel" value={form.phone} onChange={set("phone")} required />
      <FloatingInput label="Email address" type="email" value={form.email} onChange={set("email")} required />
      <FloatingInput label="Password" type="password" value={form.password} onChange={set("password")} required />
      <FloatingInput label="Company name" value={form.company} onChange={set("company")} />
      <div style={{ marginBottom: 32 }}>
        <p style={{ fontSize: 14, color: "#374151", margin: "0 0 12px", fontWeight: 500 }}>
          Are you an Agency?<span style={{ color: "red" }}>*</span>
        </p>
        <div style={{ display: "flex", gap: 28 }}>
          {["yes", "no"].map(v => (
            <label key={v} style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", fontSize: 14, color: "#374151" }}>
              <input
                type="radio" name="agency" value={v}
                checked={form.agency === v} onChange={set("agency")}
                style={{ accentColor: purple, width: 18, height: 18, cursor: "pointer" }}
              />
              {v === "yes" ? "Yes" : "No"}
            </label>
          ))}
        </div>
      </div>
      <button
        onClick={() => isValid && onSubmit()}
        style={{
          background: isValid ? purple : "#C4C4C4",
          color: "#fff", border: "none",
          borderRadius: 8, padding: "16px 0", fontSize: 15, fontWeight: 600,
          cursor: isValid ? "pointer" : "not-allowed", width: "100%",
          fontFamily: "'DM Sans', sans-serif", transition: "background 0.2s",
        }}
      >
        Create Account
      </button>
      <button onClick={onBack} style={{
        background: "none", border: "none", color: purple,
        fontSize: 13, marginTop: 16, cursor: "pointer",
        fontFamily: "'DM Sans', sans-serif",
      }}>
        ← Back to Welcome
      </button>
    </div>
  );
}

function AccountSettingsScreen() {
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
      <div style={{ padding: "28px 20px 20px", borderBottom: "1px solid #E5E7EB" }}>
        <p style={{ fontSize: 16, fontWeight: 600, color: "#1A1A2E", margin: "0 0 20px" }}>
          Account Settings
        </p>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ position: "relative", flexShrink: 0 }}>
            <div style={{
              width: 60, height: 60, borderRadius: "50%",
              background: "#D1D5DB", overflow: "hidden",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <svg width="60" height="60" viewBox="0 0 60 60">
                <rect width="60" height="60" fill="#C4B5FD" />
                <circle cx="30" cy="22" r="13" fill="#7C3AED" />
                <ellipse cx="30" cy="54" rx="22" ry="15" fill="#7C3AED" />
              </svg>
            </div>
            <div style={{
              position: "absolute", bottom: 0, right: 0,
              background: purple, borderRadius: "50%",
              width: 22, height: 22,
              display: "flex", alignItems: "center", justifyContent: "center",
              border: "2px solid #F7F7F8",
            }}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none"
                stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                <circle cx="12" cy="13" r="4" />
              </svg>
            </div>
          </div>
          <div>
            <p style={{ fontWeight: 600, fontSize: 15, margin: 0, color: "#1A1A2E" }}>Marry Doe</p>
            <p style={{ fontSize: 13, color: "#6B7280", margin: "3px 0 0" }}>Marry@Gmail.Com</p>
          </div>
        </div>
      </div>
      <div style={{ padding: "20px", borderBottom: "1px solid #E5E7EB" }}>
        <p style={{ fontSize: 14, color: "#6B7280", lineHeight: 1.75, margin: 0 }}>
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor
          Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>
      </div>
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState("welcome");

  return (
    <div style={{
      minHeight: "100vh", background: "#E5E7EB",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: 20, fontFamily: "'DM Sans', sans-serif",
    }}>
      <div style={{
        width: 375, minHeight: 700,
        background: "#F7F7F8",
        borderRadius: 24,
        boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
        display: "flex", flexDirection: "column",
        overflow: "hidden",
      }}>
        {screen === "welcome" && (
          <WelcomeScreen
            onCreateAccount={() => setScreen("create")}
            onLogin={() => setScreen("login")}
          />
        )}
        {screen === "login" && (
          <LoginScreen
            onLogin={() => setScreen("settings")}
            onBack={() => setScreen("welcome")}
          />
        )}
        {screen === "create" && (
          <CreateAccountScreen
            onSubmit={() => setScreen("settings")}
            onBack={() => setScreen("welcome")}
          />
        )}
        {screen === "settings" && (
          <AccountSettingsScreen />
        )}

        <BottomNav screen={screen} setScreen={setScreen} />
      </div>
    </div>
  );
}