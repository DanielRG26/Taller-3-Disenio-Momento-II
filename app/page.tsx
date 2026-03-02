"use client";
import { useState } from "react";

const AutoThemeIcon = () => (
  <svg viewBox="0 0 88 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <rect width="88" height="60" rx="6" fill="#EEF0FF"/>
    <rect x="6" y="8" width="36" height="5" rx="2.5" fill="#C7C9F0"/>
    <rect x="6" y="16" width="50" height="3" rx="1.5" fill="#D8DAFF"/>
    <rect x="6" y="22" width="44" height="3" rx="1.5" fill="#D8DAFF"/>
    <rect x="6" y="28" width="48" height="3" rx="1.5" fill="#D8DAFF"/>
    <rect x="56" y="8" width="26" height="44" rx="4" fill="#C7C9F0" opacity="0.6"/>
    <rect x="59" y="12" width="20" height="3" rx="1.5" fill="#A5A8E8"/>
    <rect x="59" y="18" width="16" height="3" rx="1.5" fill="#A5A8E8"/>
  </svg>
);

const LightThemeIcon = () => (
  <svg viewBox="0 0 88 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <rect width="88" height="60" rx="6" fill="#F8F9FF"/>
    <rect x="0" y="0" width="88" height="12" rx="6" fill="#EEF0FF"/>
    <rect x="0" y="8" width="88" height="4" fill="#EEF0FF"/>
    <rect x="6" y="3" width="20" height="5" rx="2" fill="#C7C9F0"/>
    <rect x="58" y="3" width="24" height="5" rx="2.5" fill="#C7C9F0"/>
    <rect x="6" y="18" width="36" height="4" rx="2" fill="#D8DAFF"/>
    <rect x="6" y="25" width="50" height="3" rx="1.5" fill="#E8EAFF"/>
    <rect x="6" y="31" width="44" height="3" rx="1.5" fill="#E8EAFF"/>
    <rect x="6" y="37" width="48" height="3" rx="1.5" fill="#E8EAFF"/>
    <rect x="6" y="43" width="38" height="3" rx="1.5" fill="#E8EAFF"/>
    <circle cx="72" cy="47" r="7" fill="#6C63FF"/>
    <path d="M69 47L71.5 49.5L75.5 44.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const DarkThemeIcon = () => (
  <svg viewBox="0 0 88 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <rect width="88" height="60" rx="6" fill="#3730A3"/>
    <rect x="0" y="0" width="88" height="13" rx="6" fill="#312E81"/>
    <rect x="0" y="8" width="88" height="5" fill="#312E81"/>
    <rect x="6" y="3" width="20" height="5" rx="2" fill="#4338CA"/>
    <rect x="58" y="3" width="24" height="5" rx="2.5" fill="#4338CA"/>
    <rect x="6" y="18" width="36" height="4" rx="2" fill="#5B52D8"/>
    <rect x="6" y="25" width="50" height="3" rx="1.5" fill="#5046CF"/>
    <rect x="6" y="31" width="44" height="3" rx="1.5" fill="#5046CF"/>
    <rect x="6" y="37" width="48" height="3" rx="1.5" fill="#5046CF"/>
    <rect x="6" y="43" width="38" height="3" rx="1.5" fill="#5046CF"/>
  </svg>
);

const Toggle = ({ value, onChange }: { value: boolean; onChange: () => void }) => (
  <button
    onClick={onChange}
    style={{
      position: "relative",
      width: "48px",
      height: "26px",
      borderRadius: "999px",
      backgroundColor: value ? "#6C63FF" : "#E2E4F0",
      border: "none",
      cursor: "pointer",
      flexShrink: 0,
      transition: "background-color 0.25s",
      padding: 0,
    }}
  >
    <span
      style={{
        position: "absolute",
        top: "3px",
        left: value ? "23px" : "3px",
        width: "20px",
        height: "20px",
        borderRadius: "50%",
        backgroundColor: "white",
        boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
        transition: "left 0.25s",
        display: "block",
      }}
    />
  </button>
);

export default function AppearancePage() {
  const [theme, setTheme] = useState<"auto" | "light" | "dark">("light");
  const [accentColor, setAccentColor] = useState("#6C63FF");
  const [reduceMotion, setReduceMotion] = useState(true);
  const [autoPlay, setAutoPlay] = useState(true);
  const [highQuality, setHighQuality] = useState(false);

  const colors = ["#F87171", "#FBBF24", "#4ADE80", "#6C63FF", "#F472B6"];

  const themes = [
    { id: "auto" as const, label: "Auto", Icon: AutoThemeIcon },
    { id: "light" as const, label: "Light", Icon: LightThemeIcon },
    { id: "dark" as const, label: "Dark", Icon: DarkThemeIcon },
  ];

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#ECEEF5", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" }}>
      <div style={{
        backgroundColor: "white",
        borderRadius: "20px",
        boxShadow: "0 4px 32px rgba(0,0,0,0.08)",
        width: "100%",
        maxWidth: "480px",
        padding: "36px 32px",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      }}>

        {/* Header */}
        <div style={{ marginBottom: "20px" }}>
          <h1 style={{ fontSize: "22px", fontWeight: 700, color: "#111827", margin: 0 }}>Appearance</h1>
          <p style={{ fontSize: "13px", color: "#9CA3AF", margin: "4px 0 0" }}>Set or customize your preferences for the system</p>
        </div>

        <hr style={{ border: "none", borderTop: "1px solid #F3F4F6", margin: "0 0 20px" }} />

        {/* Language */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "24px" }}>
          <div>
            <p style={{ fontSize: "14px", fontWeight: 600, color: "#111827", margin: 0 }}>Language</p>
            <p style={{ fontSize: "12px", color: "#9CA3AF", margin: "3px 0 0" }}>Select the language of the platform</p>
          </div>
          <div style={{ position: "relative" }}>
            <select
              style={{
                appearance: "none",
                WebkitAppearance: "none",
                border: "1.5px solid #E5E7EB",
                borderRadius: "10px",
                padding: "9px 36px 9px 14px",
                fontSize: "13px",
                color: "#374151",
                backgroundColor: "white",
                cursor: "pointer",
                outline: "none",
                fontFamily: "inherit",
              }}
              defaultValue="English"
            >
              <option>English</option>
              <option>Spanish</option>
              <option>French</option>
            </select>
            <svg style={{ position: "absolute", right: "10px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"/></svg>
          </div>
        </div>

        {/* Interface Theme */}
        <div style={{ marginBottom: "24px" }}>
          <p style={{ fontSize: "14px", fontWeight: 600, color: "#111827", margin: "0 0 3px" }}>Interface theme</p>
          <p style={{ fontSize: "12px", color: "#9CA3AF", margin: "0 0 16px" }}>Customize your application appearance</p>
          <div style={{ display: "flex", gap: "12px" }}>
            {themes.map(({ id, label, Icon }) => (
              <button
                key={id}
                onClick={() => setTheme(id)}
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "8px",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: 0,
                }}
              >
                <div style={{
                  width: "100%",
                  border: theme === id ? "2px solid #6C63FF" : "2px solid #E5E7EB",
                  borderRadius: "12px",
                  padding: "5px",
                  transition: "border-color 0.2s",
                  backgroundColor: theme === id ? "#F5F4FF" : "transparent",
                }}>
                  <div style={{ width: "100%", height: "58px", borderRadius: "8px", overflow: "hidden" }}>
                    <Icon />
                  </div>
                </div>
                <span style={{ fontSize: "13px", fontWeight: 500, color: theme === id ? "#6C63FF" : "#6B7280" }}>
                  {label}
                </span>
              </button>
            ))}
          </div>
        </div>

        <hr style={{ border: "none", borderTop: "1px solid #F3F4F6", margin: "0 0 20px" }} />

        {/* Accent Color */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>
          <div>
            <p style={{ fontSize: "14px", fontWeight: 600, color: "#111827", margin: 0 }}>Accent color</p>
            <p style={{ fontSize: "12px", color: "#9CA3AF", margin: "3px 0 0" }}>Pick your platform's main color</p>
          </div>
          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            {colors.map((hex) => (
              <button
                key={hex}
                onClick={() => setAccentColor(hex)}
                style={{
                  width: "28px",
                  height: "28px",
                  borderRadius: "50%",
                  backgroundColor: hex,
                  border: accentColor === hex ? `3px solid ${hex}` : "3px solid transparent",
                  outline: accentColor === hex ? `2px solid ${hex}` : "none",
                  outlineOffset: "1px",
                  cursor: "pointer",
                  padding: 0,
                  transform: accentColor === hex ? "scale(1.15)" : "scale(1)",
                  transition: "transform 0.15s",
                }}
              />
            ))}
          </div>
        </div>

        <hr style={{ border: "none", borderTop: "1px solid #F3F4F6", margin: "0 0 20px" }} />

        {/* Toggles */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px", marginBottom: "24px" }}>
          {[
            {
              label: "Reduce motion", value: reduceMotion, toggle: () => setReduceMotion(!reduceMotion),
              icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
            },
            {
              label: "Auto play", value: autoPlay, toggle: () => setAutoPlay(!autoPlay),
              icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>
            },
            {
              label: "High quality photo", value: highQuality, toggle: () => setHighQuality(!highQuality),
              icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
            },
          ].map(({ label, value, toggle, icon }) => (
            <div key={label} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                {icon}
                <span style={{ fontSize: "14px", fontWeight: 500, color: "#374151" }}>{label}</span>
              </div>
              <Toggle value={value} onChange={toggle} />
            </div>
          ))}
        </div>

        <hr style={{ border: "none", borderTop: "1px solid #F3F4F6", margin: "0 0 20px" }} />

        {/* Footer */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <button style={{ fontSize: "13px", color: "#9CA3AF", background: "none", border: "none", cursor: "pointer", padding: 0, fontFamily: "inherit" }}>
            Reset to default
          </button>
          <div style={{ display: "flex", gap: "10px" }}>
            <button style={{
              padding: "11px 22px",
              borderRadius: "10px",
              border: "1.5px solid #E5E7EB",
              backgroundColor: "white",
              fontSize: "14px",
              fontWeight: 600,
              color: "#374151",
              cursor: "pointer",
              fontFamily: "inherit",
            }}>
              Cancel
            </button>
            <button style={{
              padding: "11px 22px",
              borderRadius: "10px",
              border: "none",
              backgroundColor: "#6C63FF",
              fontSize: "14px",
              fontWeight: 600,
              color: "white",
              cursor: "pointer",
              fontFamily: "inherit",
            }}>
              Save Preferences
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}