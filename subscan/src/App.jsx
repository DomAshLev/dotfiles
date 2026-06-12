import { useState, useEffect, useRef } from "react";

/* ─── DESIGN TOKENS ──────────────────────────────────────────────── */
const T = {
  bg:        "#F7F6F3",
  ink:       "#111110",
  mid:       "#4A4A48",
  stone:     "#D4D0C8",
  surface:   "#EFEDE8",
  accent:    "#C8FF00",
  accentInk: "#111110",
  danger:    "#E05C3A",
};

const FONT_MONO  = "'DM Mono', 'Courier New', monospace";
const FONT_SANS  = "'Inter', -apple-system, sans-serif";

/* ─── DATA ───────────────────────────────────────────────────────── */
const BANKS = [
  { id: "barclays",   name: "Barclays",          abbr: "BARC" },
  { id: "hsbc",       name: "HSBC UK",            abbr: "HSBC" },
  { id: "lloyds",     name: "Lloyds Bank",        abbr: "LLOY" },
  { id: "natwest",    name: "NatWest",             abbr: "NWG"  },
  { id: "monzo",      name: "Monzo",               abbr: "MNZO" },
  { id: "starling",   name: "Starling Bank",       abbr: "STRL" },
  { id: "santander",  name: "Santander UK",        abbr: "BNC"  },
  { id: "nationwide", name: "Nationwide",          abbr: "NBS"  },
];

const TRANSACTIONS = {
  barclays: [
    { id:1,  merchant:"Netflix",              amount:17.99, date:"2026-06-01", cat:"Entertainment" },
    { id:2,  merchant:"Spotify",              amount:11.99, date:"2026-06-03", cat:"Music"         },
    { id:3,  merchant:"Amazon Prime",         amount:8.99,  date:"2026-05-28", cat:"Shopping"      },
    { id:4,  merchant:"Adobe Creative Cloud", amount:54.99, date:"2026-06-05", cat:"Software"      },
    { id:5,  merchant:"Tesco",                amount:62.40, date:"2026-06-07", cat:null            },
    { id:6,  merchant:"Uber",                 amount:14.20, date:"2026-06-06", cat:null            },
  ],
  hsbc: [
    { id:7,  merchant:"Apple iCloud",         amount:0.99,  date:"2026-06-01", cat:"Storage"       },
    { id:8,  merchant:"GitHub Copilot",        amount:9.17,  date:"2026-06-04", cat:"Software"      },
    { id:9,  merchant:"The Guardian",          amount:5.00,  date:"2026-06-01", cat:"News"          },
    { id:10, merchant:"PureGym",               amount:24.99, date:"2026-05-31", cat:"Health"        },
    { id:11, merchant:"Costa Coffee",          amount:4.90,  date:"2026-06-08", cat:null            },
  ],
  lloyds: [
    { id:12, merchant:"Disney+",              amount:4.99,  date:"2026-06-02", cat:"Entertainment" },
    { id:13, merchant:"Notion",               amount:14.00, date:"2026-06-01", cat:"Productivity"  },
    { id:14, merchant:"LinkedIn Premium",     amount:39.99, date:"2026-06-01", cat:"Professional"  },
    { id:15, merchant:"Sainsbury's",          amount:78.60, date:"2026-06-05", cat:null            },
  ],
  natwest: [
    { id:16, merchant:"NOW TV",               amount:9.99,  date:"2026-06-03", cat:"Entertainment" },
    { id:17, merchant:"Figma",                amount:11.00, date:"2026-06-01", cat:"Design"        },
    { id:18, merchant:"Dropbox",              amount:9.99,  date:"2026-06-02", cat:"Storage"       },
  ],
  monzo: [
    { id:19, merchant:"YouTube Premium",      amount:13.99, date:"2026-06-01", cat:"Entertainment" },
    { id:20, merchant:"Microsoft 365",        amount:7.99,  date:"2026-06-01", cat:"Software"      },
    { id:21, merchant:"Headspace",            amount:9.99,  date:"2026-05-31", cat:"Health"        },
  ],
  starling: [
    { id:22, merchant:"Audible",              amount:7.99,  date:"2026-06-01", cat:"Books"         },
    { id:23, merchant:"Calm",                 amount:29.99, date:"2026-06-01", cat:"Health"        },
    { id:24, merchant:"1Password",            amount:2.65,  date:"2026-06-01", cat:"Security"      },
  ],
  santander: [
    { id:25, merchant:"Sky Sports",           amount:29.00, date:"2026-06-01", cat:"Entertainment" },
    { id:26, merchant:"BritBox",              amount:5.99,  date:"2026-06-02", cat:"Entertainment" },
    { id:27, merchant:"Duolingo Plus",        amount:6.99,  date:"2026-06-01", cat:"Education"     },
  ],
  nationwide: [
    { id:28, merchant:"Hulu",                 amount:17.99, date:"2026-06-01", cat:"Entertainment" },
    { id:29, merchant:"Deliveroo Plus",       amount:3.99,  date:"2026-06-01", cat:"Food"          },
    { id:30, merchant:"Peloton",              amount:39.00, date:"2026-05-31", cat:"Health"        },
  ],
};

const SUB_KEYS = [
  "netflix","spotify","amazon prime","adobe","hulu","apple","github","guardian",
  "puregym","gym","disney","notion","linkedin","now tv","figma","dropbox","youtube","microsoft",
  "peloton","audible","calm","1password","icloud","copilot","creative cloud",
  "sky","britbox","duolingo","headspace","deliveroo plus",
];
const isSub = m => SUB_KEYS.some(k => m.toLowerCase().includes(k));

/* ─── HOOKS ──────────────────────────────────────────────────────── */
function useCountUp(target, duration = 900) {
  const [val, setVal] = useState(0);
  const prev = useRef(0);
  useEffect(() => {
    const start = prev.current;
    const diff  = target - start;
    if (diff === 0) return;
    const steps = 40;
    const step  = duration / steps;
    let i = 0;
    const t = setInterval(() => {
      i++;
      setVal(start + diff * (i / steps));
      if (i >= steps) { clearInterval(t); prev.current = target; }
    }, step);
    return () => clearInterval(t);
  }, [target, duration]);
  return val;
}

/* ─── INJECT STYLES ──────────────────────────────────────────────── */
const css = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Mono:ital,wght@0,300;0,400;0,500&family=Inter:wght@300;400;500;600&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: ${T.bg}; }
  input:focus { outline: none; border-color: ${T.ink} !important; }
  button:focus-visible { outline: 2px solid ${T.accent}; outline-offset: 2px; }
  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes fadeIn { from { opacity:0; transform:translateY(6px); } to { opacity:1; transform:translateY(0); } }
  .row-hover:hover { background: ${T.surface} !important; }
  .bank-btn:hover { border-color: ${T.ink} !important; }
  .tab-pill:hover { color: ${T.ink} !important; }
`;
if (!document.getElementById("subscan-styles")) {
  const s = document.createElement("style");
  s.id = "subscan-styles";
  s.textContent = css;
  document.head.appendChild(s);
}

/* ─── COMPONENTS ─────────────────────────────────────────────────── */

function Divider({ my = 0 }) {
  return <div style={{ height:1, background:T.stone, margin:`${my}px 0` }} />;
}

function Label({ children, style }) {
  return (
    <span style={{ fontFamily:FONT_MONO, fontSize:10, fontWeight:500,
      letterSpacing:"0.14em", color:T.mid, textTransform:"uppercase", ...style }}>
      {children}
    </span>
  );
}

/* ─── CONNECT SCREEN ─────────────────────────────────────────────── */
function ConnectScreen({ connectedBanks, onBack, onConnected }) {
  const [step, setStep]       = useState(0); // 0=pick 1=creds 2=loading 3=done
  const [bank, setBank]       = useState(null);
  const [user, setUser]       = useState("");
  const [pass, setPass]       = useState("");

  const available = BANKS.filter(b => !connectedBanks.find(c => c.id === b.id));

  const handleSubmit = () => {
    if (!user || !pass) return;
    setStep(2);
    setTimeout(() => setStep(3), 1800);
    setTimeout(() => { onConnected(bank); }, 3000);
  };

  return (
    <div style={{ minHeight:"100vh", background:T.bg, fontFamily:FONT_SANS,
      display:"flex", flexDirection:"column" }}>
      <div style={{ padding:"20px 24px", display:"flex", alignItems:"center",
        justifyContent:"space-between", borderBottom:`1px solid ${T.stone}` }}>
        <button onClick={onBack}
          style={{ background:"none", border:"none", cursor:"pointer",
            fontFamily:FONT_MONO, fontSize:11, color:T.mid, letterSpacing:"0.1em" }}>
          ← BACK
        </button>
        <Label>Add account</Label>
        <div style={{ width:48 }} />
      </div>

      <div style={{ flex:1, padding:"32px 24px", maxWidth:480, width:"100%", margin:"0 auto" }}>

        {step === 0 && (
          <div style={{ animation:"fadeIn 0.3s ease" }}>
            <p style={{ fontFamily:FONT_SANS, fontSize:22, fontWeight:600,
              color:T.ink, marginBottom:6, letterSpacing:"-0.02em" }}>
              Select your bank
            </p>
            <p style={{ fontFamily:FONT_SANS, fontSize:13, color:T.mid, marginBottom:28 }}>
              We'll scan for recurring charges automatically.
            </p>
            {available.length === 0 && (
              <p style={{ fontFamily:FONT_MONO, fontSize:12, color:T.mid }}>All banks connected.</p>
            )}
            <div style={{ display:"flex", flexDirection:"column", gap:1,
              border:`1px solid ${T.stone}` }}>
              {available.map((b, i) => (
                <button key={b.id} className="bank-btn"
                  onClick={() => { setBank(b); setStep(1); }}
                  style={{ display:"flex", alignItems:"center", justifyContent:"space-between",
                    padding:"16px 18px", background:T.bg, border:"none",
                    borderBottom: i < available.length-1 ? `1px solid ${T.stone}` : "none",
                    cursor:"pointer", transition:"background 0.15s" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:14 }}>
                    <span style={{ fontFamily:FONT_MONO, fontSize:10, color:T.mid,
                      letterSpacing:"0.1em", width:28 }}>{b.abbr}</span>
                    <span style={{ fontFamily:FONT_SANS, fontSize:14, fontWeight:500,
                      color:T.ink }}>{b.name}</span>
                  </div>
                  <span style={{ color:T.stone, fontSize:16 }}>→</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 1 && bank && (
          <div style={{ animation:"fadeIn 0.3s ease" }}>
            <Label style={{ display:"block", marginBottom:20 }}>{bank.abbr} · {bank.name}</Label>
            <p style={{ fontFamily:FONT_SANS, fontSize:22, fontWeight:600,
              color:T.ink, marginBottom:4, letterSpacing:"-0.02em" }}>
              Sign in
            </p>
            <p style={{ fontFamily:FONT_SANS, fontSize:13, color:T.mid, marginBottom:32 }}>
              Demo only — no data is transmitted.
            </p>
            {[
              { label:"Username", val:user, set:setUser, type:"text" },
              { label:"Password", val:pass, set:setPass, type:"password" },
            ].map(f => (
              <div key={f.label} style={{ marginBottom:20 }}>
                <Label style={{ display:"block", marginBottom:8 }}>{f.label}</Label>
                <input type={f.type} value={f.val} onChange={e => f.set(e.target.value)}
                  style={{ width:"100%", background:T.bg, border:`1px solid ${T.stone}`,
                    padding:"12px 14px", fontFamily:FONT_SANS, fontSize:14, color:T.ink,
                    borderRadius:0, transition:"border-color 0.15s" }} />
              </div>
            ))}
            <button onClick={handleSubmit}
              style={{ width:"100%", padding:"14px", background: user && pass ? T.ink : T.stone,
                color: user && pass ? T.bg : T.mid, border:"none", cursor: user && pass ? "pointer":"default",
                fontFamily:FONT_MONO, fontSize:11, letterSpacing:"0.12em",
                transition:"background 0.2s" }}>
              CONNECT ACCOUNT
            </button>
          </div>
        )}

        {step === 2 && (
          <div style={{ display:"flex", flexDirection:"column", alignItems:"center",
            justifyContent:"center", height:260, animation:"fadeIn 0.3s ease" }}>
            <div style={{ width:32, height:32, border:`2px solid ${T.stone}`,
              borderTop:`2px solid ${T.ink}`, borderRadius:"50%",
              animation:"spin 0.8s linear infinite", marginBottom:20 }} />
            <Label>Scanning transactions</Label>
          </div>
        )}

        {step === 3 && bank && (
          <div style={{ display:"flex", flexDirection:"column", alignItems:"center",
            justifyContent:"center", height:260, animation:"fadeIn 0.3s ease" }}>
            <div style={{ fontFamily:FONT_MONO, fontSize:48, color:T.ink, marginBottom:12 }}>✓</div>
            <p style={{ fontFamily:FONT_SANS, fontSize:16, fontWeight:600, color:T.ink, marginBottom:4 }}>
              {bank.name} connected
            </p>
            <p style={{ fontFamily:FONT_MONO, fontSize:11, color:T.mid, letterSpacing:"0.1em" }}>
              {(TRANSACTIONS[bank.id]||[]).filter(t=>isSub(t.merchant)).length} SUBSCRIPTIONS FOUND
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── MAIN DASHBOARD ─────────────────────────────────────────────── */
export default function App() {
  const [screen, setScreen]         = useState("dashboard");
  const [banks, setBanks]           = useState([]);
  const [activeFilter, setFilter]   = useState("ALL");
  const [aiText, setAiText]         = useState("");
  const [aiLoading, setAiLoading]   = useState(false);

  const allTx   = banks.flatMap(b =>
    (TRANSACTIONS[b.id]||[]).map(t => ({ ...t, bankName:b.name, bankId:b.id }))
  );
  const subs     = allTx.filter(t => isSub(t.merchant));
  const total    = subs.reduce((s,t) => s + t.amount, 0);
  const animated = useCountUp(total);

  const cats     = ["ALL", ...new Set(subs.map(s => s.cat || "Other"))];
  const visible  = activeFilter === "ALL" ? subs : subs.filter(s => (s.cat||"Other") === activeFilter);

  const addBank  = (bank) => { setBanks(p => [...p, bank]); setScreen("dashboard"); };
  const rmBank   = (id)   => setBanks(p => p.filter(b => b.id !== id));

  const getInsight = async () => {
    setAiLoading(true); setAiText("");
    const list = subs.map(s=>`${s.merchant} £${s.amount}`).join(", ");
    try {
      const res  = await fetch("https://api.anthropic.com/v1/messages", {
        method:"POST", headers:{"Content-Type":"application/json"},
        body: JSON.stringify({ model:"claude-sonnet-4-6", max_tokens:1000,
          messages:[{ role:"user", content:
            `Subscription auditor. Analyse: ${list}. Total: £${total.toFixed(2)}/mo. ` +
            `In 2 sharp sentences: flag any duplicates or probable waste, give one specific cut. ` +
            `No preamble, no filler.` }] })
      });
      const d = await res.json();
      setAiText(d.content?.[0]?.text || "—");
    } catch { setAiText("Connection error."); }
    setAiLoading(false);
  };

  if (screen === "connect") return (
    <ConnectScreen connectedBanks={banks}
      onBack={() => setScreen("dashboard")} onConnected={addBank} />
  );

  /* ── EMPTY ── */
  if (banks.length === 0) return (
    <div style={{ minHeight:"100vh", background:T.bg, fontFamily:FONT_SANS,
      display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center",
      padding:32 }}>
      <Label style={{ display:"block", marginBottom:24, textAlign:"center" }}>SUBSCAN</Label>
      <p style={{ fontSize:28, fontWeight:600, color:T.ink, letterSpacing:"-0.03em",
        marginBottom:8, textAlign:"center" }}>
        Know what you pay for.
      </p>
      <p style={{ fontSize:14, color:T.mid, marginBottom:40, textAlign:"center", maxWidth:280 }}>
        Connect a bank account to surface every recurring charge.
      </p>
      <button onClick={() => setScreen("connect")}
        style={{ padding:"14px 32px", background:T.ink, color:T.bg, border:"none",
          cursor:"pointer", fontFamily:FONT_MONO, fontSize:11, letterSpacing:"0.14em" }}>
        CONNECT BANK →
      </button>
    </div>
  );

  /* ── DASHBOARD ── */
  return (
    <div style={{ minHeight:"100vh", background:T.bg, fontFamily:FONT_SANS }}>

      {/* ── NAV ── */}
      <div style={{ padding:"18px 24px", display:"flex", alignItems:"center",
        justifyContent:"space-between", borderBottom:`1px solid ${T.stone}` }}>
        <Label>SUBSCAN</Label>
        <button onClick={() => setScreen("connect")}
          style={{ fontFamily:FONT_MONO, fontSize:10, letterSpacing:"0.12em",
            background:T.accent, color:T.accentInk, border:"none",
            padding:"7px 14px", cursor:"pointer" }}>
          + ACCOUNT
        </button>
      </div>

      <div style={{ maxWidth:540, margin:"0 auto", padding:"0 0 60px" }}>

        {/* ── HERO TOTAL ── */}
        <div style={{ padding:"40px 24px 32px" }}>
          <Label style={{ display:"block", marginBottom:12 }}>Monthly outflow</Label>
          <div style={{ display:"flex", alignItems:"baseline", gap:4 }}>
            <span style={{ fontFamily:FONT_MONO, fontSize:10, color:T.mid,
              letterSpacing:"0.08em", paddingBottom:6 }}>GBP</span>
            <span style={{ fontFamily:FONT_MONO, fontSize:64, fontWeight:400,
              color:T.ink, letterSpacing:"-0.04em", lineHeight:1 }}>
              {animated.toFixed(2)}
            </span>
          </div>
          <div style={{ display:"flex", gap:24, marginTop:16 }}>
            <div>
              <span style={{ fontFamily:FONT_MONO, fontSize:16, color:T.ink }}>
                {subs.length}
              </span>
              <Label style={{ marginLeft:6 }}>active</Label>
            </div>
            <div>
              <span style={{ fontFamily:FONT_MONO, fontSize:16, color:T.ink }}>
                £{(total * 12).toFixed(0)}
              </span>
              <Label style={{ marginLeft:6 }}>per year</Label>
            </div>
            <div>
              <span style={{ fontFamily:FONT_MONO, fontSize:16, color:T.ink }}>
                {banks.length}
              </span>
              <Label style={{ marginLeft:6 }}>accounts</Label>
            </div>
          </div>
        </div>

        <Divider />

        {/* ── AI INSIGHT ── */}
        <div style={{ padding:"24px 24px" }}>
          {aiText ? (
            <div style={{ animation:"fadeIn 0.4s ease" }}>
              <Label style={{ display:"block", marginBottom:10 }}>AI AUDIT</Label>
              <p style={{ fontFamily:FONT_SANS, fontSize:13, color:T.ink,
                lineHeight:1.7, borderLeft:`2px solid ${T.accent}`, paddingLeft:14 }}>
                {aiText}
              </p>
            </div>
          ) : (
            <button onClick={getInsight} disabled={aiLoading}
              style={{ fontFamily:FONT_MONO, fontSize:10, letterSpacing:"0.12em",
                background:"none", border:`1px solid ${T.stone}`, color: aiLoading ? T.mid : T.ink,
                padding:"10px 18px", cursor:"pointer", transition:"border-color 0.15s",
                display:"flex", alignItems:"center", gap:8 }}>
              {aiLoading
                ? <><span style={{ width:10,height:10,border:`1.5px solid ${T.stone}`,
                    borderTop:`1.5px solid ${T.ink}`,borderRadius:"50%",
                    display:"inline-block",animation:"spin 0.7s linear infinite" }} />
                  ANALYSING…</>
                : "RUN AI AUDIT →"}
            </button>
          )}
        </div>

        <Divider />

        {/* ── CONNECTED BANKS ── */}
        <div style={{ padding:"24px 24px" }}>
          <Label style={{ display:"block", marginBottom:14 }}>Connected accounts</Label>
          <div style={{ display:"flex", flexDirection:"column", gap:0,
            border:`1px solid ${T.stone}` }}>
            {banks.map((b, i) => (
              <div key={b.id} style={{ display:"flex", alignItems:"center",
                justifyContent:"space-between", padding:"13px 16px",
                borderBottom: i < banks.length-1 ? `1px solid ${T.stone}` : "none" }}>
                <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                  <span style={{ fontFamily:FONT_MONO, fontSize:10, color:T.mid,
                    letterSpacing:"0.1em", width:28 }}>{b.abbr}</span>
                  <span style={{ fontFamily:FONT_SANS, fontSize:13, color:T.ink }}>{b.name}</span>
                </div>
                <div style={{ display:"flex", alignItems:"center", gap:14 }}>
                  <span style={{ fontFamily:FONT_MONO, fontSize:10, color:T.mid }}>
                    {(TRANSACTIONS[b.id]||[]).filter(t=>isSub(t.merchant)).length} subs
                  </span>
                  <button onClick={() => rmBank(b.id)}
                    style={{ background:"none", border:"none", cursor:"pointer",
                      fontFamily:FONT_MONO, fontSize:11, color:T.stone,
                      padding:"2px 4px", transition:"color 0.15s" }}
                    onMouseOver={e=>e.target.style.color=T.danger}
                    onMouseOut={e=>e.target.style.color=T.stone}>✕</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <Divider />

        {/* ── FILTER TABS ── */}
        <div style={{ padding:"20px 24px 0",
          display:"flex", gap:0, overflowX:"auto",
          borderBottom:`1px solid ${T.stone}` }}>
          {cats.map(c => (
            <button key={c} className="tab-pill" onClick={() => setFilter(c)}
              style={{ fontFamily:FONT_MONO, fontSize:10, letterSpacing:"0.12em",
                background:"none", border:"none", borderBottom:
                  activeFilter===c ? `2px solid ${T.ink}` : "2px solid transparent",
                padding:"0 16px 12px", cursor:"pointer", whiteSpace:"nowrap",
                color: activeFilter===c ? T.ink : T.mid,
                transition:"color 0.15s" }}>
              {c}
            </button>
          ))}
        </div>

        {/* ── SUBSCRIPTION LIST ── */}
        <div>
          {visible.sort((a,b) => b.amount - a.amount).map((sub, i) => (
            <div key={sub.id} className="row-hover"
              style={{ display:"flex", alignItems:"center", padding:"16px 24px",
                borderBottom:`1px solid ${T.stone}`, background:T.bg,
                transition:"background 0.12s", animation:`fadeIn 0.3s ease ${i*0.03}s both` }}>
              <div style={{ flex:1 }}>
                <p style={{ fontFamily:FONT_SANS, fontSize:14, fontWeight:500,
                  color:T.ink, marginBottom:3 }}>{sub.merchant}</p>
                <div style={{ display:"flex", gap:12 }}>
                  <Label>{sub.bankName}</Label>
                  {sub.cat && <Label style={{ color:T.stone }}>·</Label>}
                  {sub.cat && <Label>{sub.cat}</Label>}
                </div>
              </div>
              <div style={{ textAlign:"right" }}>
                <p style={{ fontFamily:FONT_MONO, fontSize:15, color:T.ink, letterSpacing:"-0.01em" }}>
                  £{sub.amount.toFixed(2)}
                </p>
                <Label style={{ color:T.stone }}>/mo</Label>
              </div>
            </div>
          ))}
        </div>

        {visible.length === 0 && (
          <div style={{ padding:"48px 24px", textAlign:"center" }}>
            <Label>No subscriptions in this category</Label>
          </div>
        )}
      </div>
    </div>
  );
}
