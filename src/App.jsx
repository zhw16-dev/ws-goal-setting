import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  user,
  accounts as initialAccounts,
  goalTypes,
  newAccountTypes,
  formatCurrency,
  formatCurrencyShort,
  formatCurrencyExact,
  formatNumber,
  getMonthYear,
  addMonths,
  generateDateOptions,
  formatDuration,
} from "./data";
import "./App.css";

/* ── Transition variants ── */
const slideRight = { initial: { x: "100%" }, animate: { x: 0 }, exit: { x: "-30%", opacity: 0.5 } };
const slideLeft  = { initial: { x: "-100%" }, animate: { x: 0 }, exit: { x: "100%" } };
const slideUp    = { initial: { y: "100%" }, animate: { y: 0 }, exit: { y: "100%" } };
const fadeIn     = { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } };
const transition = { duration: 0.3, ease: [0.4, 0, 0.2, 1] };

/* ── Icons ── */
const BellIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>
  </svg>
);
const GiftIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/>
    <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>
  </svg>
);
const ProfileIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
  </svg>
);
const EyeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
  </svg>
);
const HomeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none">
    <path d="M12.71 2.29a1 1 0 00-1.42 0l-9 9a1 1 0 001.42 1.42L4 12.41V21a1 1 0 001 1h5a1 1 0 001-1v-5h2v5a1 1 0 001 1h5a1 1 0 001-1v-8.59l.29.3a1 1 0 001.42-1.42l-9-9z"/>
  </svg>
);
const SearchIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);
const TransferIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="7 3 3 7 7 11"/><line x1="3" y1="7" x2="21" y2="7"/>
    <polyline points="17 13 21 17 17 21"/><line x1="21" y1="17" x2="3" y2="17"/>
  </svg>
);
const ClockIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
  </svg>
);
const BackIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 18 9 12 15 6"/>
  </svg>
);
const CloseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);
const ChevronRight = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6"/>
  </svg>
);
const ArrowRight = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
  </svg>
);
const PencilIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
);
const GearIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
  </svg>
);
const CardIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/>
  </svg>
);
const PlusIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);
const RefreshIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/>
    <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>
  </svg>
);
const BillIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>
  </svg>
);
const DollarIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
  </svg>
);
const SendIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 2L11 13"/><path d="M22 2L15 22L11 13L2 9L22 2Z"/>
  </svg>
);
const CreditCardSmall = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/>
  </svg>
);
const PinIcon = ({ filled }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 17v5"/><path d="M9 2h6l-1.5 5H10.5L9 2z"/><path d="M5.5 12H18.5L17 7H7L5.5 12z"/><line x1="5.5" y1="12" x2="18.5" y2="12"/>
  </svg>
);

/* Flags */
const FlagPair = () => (
  <div className="flag-pair">
    <span className="flag-emoji">{"\uD83C\uDDE8\uD83C\uDDE6"}</span>
    <span className="flag-emoji">{"\uD83C\uDDFA\uD83C\uDDF8"}</span>
  </div>
);

/* ── Investment chart SVG ── */
function InvestmentChart({ flat }) {
  if (flat) {
    return (
      <div className="acct-chart">
        <svg viewBox="0 0 335 200" preserveAspectRatio="none" width="100%" height="200">
          <line x1="0" y1="150" x2="335" y2="150" stroke="var(--ws-grey-200)" strokeWidth="1.5" strokeDasharray="4 4" />
        </svg>
      </div>
    );
  }
  return (
    <div className="acct-chart">
      <svg viewBox="0 0 335 200" preserveAspectRatio="none" width="100%" height="200">
        <defs>
          <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--ws-green)" stopOpacity="0.08"/>
            <stop offset="100%" stopColor="var(--ws-green)" stopOpacity="0"/>
          </linearGradient>
        </defs>
        <path d="M0,180 L15,175 L30,170 L45,168 L60,172 L75,165 L90,160 L105,155 L120,150 L135,148 L150,140 L165,135 L180,130 L195,128 L210,120 L225,115 L240,110 L255,105 L270,95 L285,80 L300,60 L310,45 L320,50 L330,40 L335,42"
          fill="none" stroke="var(--ws-green)" strokeWidth="2"/>
        <path d="M0,180 L15,175 L30,170 L45,168 L60,172 L75,165 L90,160 L105,155 L120,150 L135,148 L150,140 L165,135 L180,130 L195,128 L210,120 L225,115 L240,110 L255,105 L270,95 L285,80 L300,60 L310,45 L320,50 L330,40 L335,42 L335,200 L0,200 Z"
          fill="url(#chartFill)"/>
      </svg>
    </div>
  );
}

/* ── Interest bar chart ── */
function InterestBarChart() {
  const bars = [18, 45, 60, 72, 85, 90];
  return (
    <div className="interest-bars">
      {bars.map((h, i) => (
        <div key={i} className="interest-bar" style={{ height: `${h}%`, opacity: 0.35 + (i * 0.13) }} />
      ))}
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════ */
/*  Bottom Nav                                                       */
/* ══════════════════════════════════════════════════════════════════ */
function BottomNav() {
  return (
    <div className="bottom-nav">
      <button className="bottom-nav-item active"><HomeIcon /><span className="nav-label">Home</span></button>
      <button className="bottom-nav-item"><SearchIcon /><span className="nav-label">Search</span></button>
      <button className="bottom-nav-item"><TransferIcon /><span className="nav-label">Move</span></button>
      <button className="bottom-nav-item"><ClockIcon /><span className="nav-label">Activity</span></button>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════ */
/*  Progress Ring                                                    */
/* ══════════════════════════════════════════════════════════════════ */
function ProgressRing({ percent, size = 160, strokeWidth = 10 }) {
  const r = (size - strokeWidth) / 2;
  const C = 2 * Math.PI * r;
  const [off, setOff] = useState(C);
  useEffect(() => { const t = setTimeout(() => setOff(C - (percent / 100) * C), 100); return () => clearTimeout(t); }, [percent, C]);
  return (
    <div className="progress-ring-wrap">
      <svg width={size} height={size}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="var(--ws-grey-50)" strokeWidth={strokeWidth} />
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="var(--ws-green)" strokeWidth={strokeWidth}
          strokeLinecap="round" strokeDasharray={C} strokeDashoffset={off}
          style={{ transition: "stroke-dashoffset 1.2s cubic-bezier(0.4, 0, 0.2, 1)" }}
        />
      </svg>
      <div className="progress-ring-text">
        <span className="progress-ring-percent">{Math.round(percent)}%</span>
        <span className="progress-ring-label">of goal</span>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════ */
/*  Goal Card (reusable)                                             */
/* ══════════════════════════════════════════════════════════════════ */
function GoalCardFilled({ goal, onClick }) {
  return (
    <div className="goal-card-filled" onClick={onClick}>
      <div className="goal-card-row">
        <span className="goal-card-label"><span>{goal.icon}</span> {goal.name || goal.label}</span>
        <span className="badge-on-track">On track</span>
      </div>
      <div className="goal-card-amounts">{formatCurrencyShort(goal.currentAmount)} of {formatCurrencyShort(goal.targetAmount)}</div>
      <div className="goal-card-progress">
        <div className="progress-track">
          <motion.div className="progress-fill" initial={{ width: 0 }} animate={{ width: `${goal.progressPercent}%` }} transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }} />
        </div>
      </div>
      <div className="goal-card-contribution">Contributing {formatCurrencyShort(goal.monthlyContribution)}/mo</div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════ */
/*  Pin Popup Modal                                                  */
/* ══════════════════════════════════════════════════════════════════ */
function PinPopup({ onConfirm, onCancel }) {
  return (
    <div className="pin-popup-overlay" onClick={onCancel}>
      <motion.div className="pin-popup" initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.2 }}
        onClick={e => e.stopPropagation()}>
        <div className="pin-popup-icon">{"\uD83D\uDCCC"}</div>
        <div className="pin-popup-title">Pin to home?</div>
        <div className="pin-popup-desc">This goal will appear on your main home page for quick access.</div>
        <div className="pin-popup-actions">
          <button className="btn-secondary pin-popup-btn" onClick={onCancel}>Cancel</button>
          <button className="btn-primary pin-popup-btn" onClick={onConfirm}>Pin it</button>
        </div>
      </motion.div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════ */
/*  Screen 0 — Home Feed                                             */
/* ══════════════════════════════════════════════════════════════════ */
function HomeFeed({ goals, accounts, promptDismissed, onDismissPrompt, onCreateGoal, onViewGoal, onViewAccount }) {
  const spendTotal = accounts.filter(a => a.type === "Spending").reduce((s, a) => s + a.balance, 0);
  const investTotal = accounts.filter(a => a.type !== "Spending").reduce((s, a) => s + a.balance, 0);
  const pinnedGoals = goals.filter(g => g.pinned);

  return (
    <div className="home-feed">
      {/* Sticky top bar */}
      <div className="home-top-bar">
        <div className="home-top-left">
          <button className="home-bell-btn">
            <BellIcon /><span className="home-bell-dot" />
          </button>
        </div>
        <div className="home-tab-pill">
          <span className="home-tab-dot" />
          <button className="home-tab-pill-btn">Home</button>
          <span className="home-tab-dot" />
        </div>
        <div className="home-top-right">
          <button className="home-icon-btn"><GiftIcon /></button>
          <button className="home-icon-btn"><ProfileIcon /></button>
        </div>
      </div>

      <div className="home-scrollable">
        {/* Wealth total */}
        <div className="home-wealth">
          <span className="home-wealth-amount">{formatCurrency(user.totalWealth)}</span>
          <button className="home-eye-btn"><EyeIcon /></button>
        </div>

        {/* Spend / Invest cards */}
        <div className="home-summary-row">
          <div className="home-summary-card">
            <span className="home-summary-label">Spend</span>
            <span className="home-summary-amount">{formatCurrency(spendTotal)}</span>
            <div className="home-summary-gain"><span className="gain-pill">+$7.18 this month</span></div>
          </div>
          <div className="home-summary-card">
            <span className="home-summary-label">Invest</span>
            <span className="home-summary-amount">{formatCurrency(investTotal)}</span>
            <div className="home-summary-gain"><span className="gain-pill">+ {user.allTimeGainPercent}% all time</span></div>
          </div>
        </div>

        {/* Goal prompt card (tax-return style) — before first goal, not dismissed */}
        {goals.length === 0 && !promptDismissed && (
          <div className="goal-prompt-card">
            <button className="goal-prompt-close" onClick={onDismissPrompt}><CloseIcon /></button>
            <div className="goal-prompt-content">
              <div className="goal-prompt-text">
                <div className="goal-prompt-title">Set a financial goal</div>
                <div className="goal-prompt-body">Get smart insights, track your progress, and stay on pace to reach what matters most.</div>
                <button className="goal-prompt-btn" onClick={onCreateGoal}>Set a goal</button>
              </div>
              <div className="goal-prompt-illustration">{"\uD83C\uDFAF"}</div>
            </div>
          </div>
        )}

        {/* Pinned goal cards */}
        {pinnedGoals.map(g => (
          <GoalCardFilled key={g.id} goal={g} onClick={() => onViewGoal(g)} />
        ))}

        {/* Holdings */}
        <div className="home-holdings-row">
          <div className="home-holdings">
            <div className="home-holdings-left">
              <div className="holdings-icons">
                <div className="holdings-icon-circle" style={{ background: "#0052FF" }}>i</div>
                <div className="holdings-icon-circle" style={{ background: "#7C3AED" }}>X</div>
                <div className="holdings-icon-circle" style={{ background: "#047857" }}>V</div>
              </div>
              <span className="home-holdings-text">8 holdings</span>
            </div>
            <div className="home-holdings-right">
              <span className="home-holdings-view-all">View all</span>
              <ArrowRight />
            </div>
          </div>
          <div className="home-share-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/>
            </svg>
          </div>
        </div>

        {/* Accounts */}
        <div className="home-accounts-section">
          <div className="home-accounts-header">
            <span className="home-accounts-title">Accounts</span>
            <button className="home-accounts-edit-circle"><PencilIcon /></button>
          </div>
          <div className="home-accounts-list">
            {accounts.map(a => (
              <div className="home-account-card" key={a.id} onClick={() => onViewAccount(a)}>
                <div className="home-account-left">
                  <span className="home-account-name">{a.label}</span>
                  <span className="home-account-type">{a.type}</span>
                </div>
                <div className="home-account-right">
                  <span className="home-account-balance">{formatCurrency(a.balance)}</span>
                  {a.gainPercent != null && <span className="home-account-gain">+ {a.gainPercent}% all time</span>}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* For you section — after first goal, create more */}
        {goals.length > 0 && (
          <div className="for-you-section">
            <div className="for-you-title">For you</div>
            <div className="for-you-card" onClick={onCreateGoal}>
              <div className="for-you-card-inner dark">
                <div className="for-you-card-text">
                  <div className="for-you-card-title">Set another goal</div>
                  <div className="for-you-card-body">Track multiple goals across your accounts and get personalized insights.</div>
                  <button className="for-you-card-btn" onClick={onCreateGoal}>Get started</button>
                </div>
                <div className="for-you-card-emoji">{"\u2726"}</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════ */
/*  Investment Account Detail View (TFSA / RRSP / FHSA)             */
/* ══════════════════════════════════════════════════════════════════ */
function InvestmentAccountView({ account, goals, onBack, onViewGoal, onPin }) {
  const timeRanges = ["1D", "1W", "1M", "3M", "YTD", "1Y", "ALL"];
  const [selectedRange, setSelectedRange] = useState("ALL");
  const goalsHere = goals.filter(g => g.linkedAccount === account.id);

  return (
    <div className="acct-detail-screen">
      <div className="top-nav">
        <button className="nav-btn" onClick={onBack}><BackIcon /></button>
        <span className="top-nav-title">{account.label}</span>
        <button className="nav-btn"><GearIcon /></button>
      </div>

      <div className="acct-detail-scrollable">
        {/* Balance */}
        <div className="acct-balance-section">
          <div className="acct-balance-row">
            <div>
              <div className="acct-balance">{formatCurrencyExact(account.balance)} <span className="acct-cad">CAD</span></div>
              {!account.isNew && account.gainAmount > 0 && (
                <div className="acct-gain">+ {formatCurrencyExact(account.gainAmount)} (+ {account.gainPercent}%) all time <ArrowRight /></div>
              )}
            </div>
            {!account.isNew && <FlagPair />}
          </div>
        </div>

        {/* Chart */}
        <InvestmentChart flat={account.isNew} />

        {/* Time range pills */}
        <div className="time-range-row">
          {timeRanges.map(r => (
            <button key={r} className={`time-range-pill${selectedRange === r ? " active" : ""}`} onClick={() => setSelectedRange(r)}>{r}</button>
          ))}
        </div>

        {/* Goal cards if linked */}
        {goalsHere.map(goalHere => (
          <div key={goalHere.id} className="acct-goal-card-wrap">
            <div className="acct-goal-card" onClick={() => onViewGoal(goalHere)}>
              <div className="goal-card-row">
                <span className="goal-card-label"><span>{goalHere.icon}</span> {goalHere.name || goalHere.label}</span>
                <span className="badge-on-track">On track</span>
              </div>
              <div className="goal-card-amounts">{formatCurrencyShort(goalHere.currentAmount)} of {formatCurrencyShort(goalHere.targetAmount)}</div>
              <div className="goal-card-progress">
                <div className="progress-track">
                  <motion.div className="progress-fill" initial={{ width: 0 }} animate={{ width: `${goalHere.progressPercent}%` }} transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }} />
                </div>
              </div>
              <div className="goal-card-bottom-row">
                <span className="goal-card-contribution">Contributing {formatCurrencyShort(goalHere.monthlyContribution)}/mo</span>
                <button className={`pin-icon-btn${goalHere.pinned ? " pinned" : ""}`} onClick={e => { e.stopPropagation(); onPin(goalHere); }}>
                  <PinIcon filled={goalHere.pinned} />
                </button>
              </div>
            </div>
          </div>
        ))}

        {/* Available to trade */}
        <div className="available-card">
          <div className="available-title">Available to trade</div>
          <div className="available-amount">{formatCurrencyExact(account.availableCAD)} <span className="available-cad">CAD</span> <span className="available-info">{"\u24D8"}</span></div>
          <div className="available-row">
            <span className="available-row-label">CAD available</span>
            <span className="available-row-value">{formatCurrencyExact(account.availableCAD)} CAD</span>
          </div>
          <div className="available-row">
            <span className="available-row-label">USD available</span>
            <span className="available-row-value">{formatCurrencyExact(account.availableUSD)} USD</span>
          </div>
        </div>

        {/* Action buttons */}
        <div className="acct-actions-row">
          <button className="acct-action-btn dark"><SearchIcon /></button>
          <button className="acct-action-btn light"><PlusIcon /></button>
          <button className="acct-action-btn light"><TransferIcon /></button>
          <button className="acct-action-btn light"><RefreshIcon /></button>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════ */
/*  Chequing Account Detail View                                     */
/* ══════════════════════════════════════════════════════════════════ */
function ChequingAccountView({ account, goals, onBack, onViewGoal, onPin }) {
  const grouped = {};
  (account.activity || []).forEach(a => {
    if (!grouped[a.date]) grouped[a.date] = [];
    grouped[a.date].push(a);
  });
  const goalsHere = goals.filter(g => g.linkedAccount === account.id);

  return (
    <div className="acct-detail-screen">
      <div className="top-nav">
        <button className="nav-btn" onClick={onBack}><BackIcon /></button>
        <span className="top-nav-title">{account.label}</span>
        <div className="top-nav-right-group">
          <button className="nav-btn"><CardIcon /></button>
          <button className="nav-btn"><GearIcon /></button>
        </div>
      </div>

      <div className="acct-detail-scrollable">
        {/* Balance */}
        <div className="chq-balance-section">
          <div className="chq-balance-row">
            <div className="chq-balance">{formatCurrencyExact(account.balance)}</div>
            {account.cardNumber && (
              <div className="chq-card-badge">
                <CreditCardSmall />
                <span>{"\u2022\u2022\u2022\u2022"} {account.cardNumber}</span>
              </div>
            )}
          </div>
        </div>

        {/* Interest card */}
        {account.interest && (
          <div className="interest-card">
            <div className="interest-card-left">
              <div className="interest-card-label">{account.interest.month} interest</div>
              <div className="interest-card-amount">${account.interest.amount.toFixed(2)}</div>
              <div className="interest-card-rate">{account.interest.rate}%</div>
            </div>
            <InterestBarChart />
          </div>
        )}

        {/* Action buttons with labels */}
        <div className="chq-actions-row">
          <div className="chq-action-col">
            <button className="chq-action-btn dark"><PlusIcon /></button>
            <span className="chq-action-label">Add</span>
          </div>
          <div className="chq-action-col">
            <button className="chq-action-btn dark"><TransferIcon /></button>
            <span className="chq-action-label">Transfer</span>
          </div>
          <div className="chq-action-col">
            <button className="chq-action-btn light"><span className="interac-text">Interac</span></button>
            <span className="chq-action-label">e-Transfer</span>
          </div>
          <div className="chq-action-col">
            <button className="chq-action-btn light"><BillIcon /></button>
            <span className="chq-action-label">Pay bill</span>
          </div>
        </div>

        {/* Goal cards if linked to this account */}
        {goalsHere.map(goalHere => (
          <div key={goalHere.id} className="acct-goal-card-wrap" style={{ padding: "16px 20px 0" }}>
            <div className="acct-goal-card" style={{ margin: 0 }} onClick={() => onViewGoal(goalHere)}>
              <div className="goal-card-row">
                <span className="goal-card-label"><span>{goalHere.icon}</span> {goalHere.name || goalHere.label}</span>
                <span className="badge-on-track">On track</span>
              </div>
              <div className="goal-card-amounts">{formatCurrencyShort(goalHere.currentAmount)} of {formatCurrencyShort(goalHere.targetAmount)}</div>
              <div className="goal-card-progress">
                <div className="progress-track">
                  <motion.div className="progress-fill" initial={{ width: 0 }} animate={{ width: `${goalHere.progressPercent}%` }} transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }} />
                </div>
              </div>
              <div className="goal-card-bottom-row">
                <span className="goal-card-contribution">Contributing {formatCurrencyShort(goalHere.monthlyContribution)}/mo</span>
                <button className={`pin-icon-btn${goalHere.pinned ? " pinned" : ""}`} onClick={e => { e.stopPropagation(); onPin(goalHere); }}>
                  <PinIcon filled={goalHere.pinned} />
                </button>
              </div>
            </div>
          </div>
        ))}

        {/* Activity */}
        <div className="activity-section">
          <div className="activity-title">Activity</div>
          {Object.keys(grouped).map(date => (
            <div key={date} className="activity-group">
              <div className="activity-date">{date}</div>
              {grouped[date].map((tx, i) => (
                <div key={i} className="activity-row">
                  <div className="activity-icon-circle">
                    {tx.amount > 0 ? <DollarIcon /> : tx.desc === "Purchase" ? <CreditCardSmall /> : <SendIcon />}
                  </div>
                  <div className="activity-info">
                    <div className="activity-name">{tx.name}</div>
                    <div className="activity-desc">{tx.desc}</div>
                  </div>
                  <div className={`activity-amount${tx.amount < 0 ? " negative" : ""}`}>
                    {tx.amount < 0 ? `\u2013 ${formatCurrencyExact(Math.abs(tx.amount))} CAD` : `${formatCurrencyExact(tx.amount)} CAD`}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════ */
/*  Screen 1 — Goal Type Selection                                   */
/* ══════════════════════════════════════════════════════════════════ */
function GoalTypeSelection({ onClose, onSelect }) {
  return (
    <div className="goal-type-screen">
      <div className="top-nav">
        <button className="nav-btn" onClick={onClose}><CloseIcon /></button>
        <span className="top-nav-title" />
        <span style={{ width: 48 }} />
      </div>
      <div className="page-content">
        <h1 className="goal-type-title">What are you saving for?</h1>
        <p className="goal-type-subtitle">We'll help you figure out how much you need and track your progress.</p>
        <div className="goal-type-list">
          {goalTypes.map(gt => (
            <div key={gt.id} className="goal-type-tile" onClick={() => onSelect(gt)}>
              <span className="emoji">{gt.icon}</span>
              <div className="info">
                <div className="goal-label">{gt.label}</div>
                <div className="goal-desc">{gt.description}</div>
              </div>
              <span className="chevron"><ChevronRight /></span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════ */
/*  Screen 2 — Goal Details Input                                    */
/* ══════════════════════════════════════════════════════════════════ */
function GoalDetailsInput({ goalType, onBack, onContinue }) {
  const [amount, setAmount] = useState(goalType.defaultAmount);
  const [months, setMonths] = useState(goalType.defaultMonths);
  const [goalName, setGoalName] = useState(goalType.label);
  const dateOptions = useRef(generateDateOptions()).current;

  const displayAmount = amount ? formatNumber(amount) : "";

  const handleAmountChange = (e) => {
    const raw = e.target.value.replace(/[^0-9]/g, "");
    setAmount(raw ? parseInt(raw, 10) : 0);
  };

  return (
    <div className="goal-details-screen">
      <div className="top-nav">
        <button className="nav-btn" onClick={onBack}><BackIcon /></button>
        <span className="top-nav-title">{goalType.label}</span>
        <span style={{ width: 48 }} />
      </div>
      <div className="page-content">
        <div className="goal-details-header">
          <div className="emoji">{goalType.icon}</div>
        </div>

        <div className="input-section">
          <div className="input-label">Goal name</div>
          <input className="name-input" type="text" value={goalName} onChange={e => setGoalName(e.target.value)} placeholder="e.g. Dream vacation" maxLength={40} />
        </div>

        <div className="input-section">
          <div className="input-label">Target amount</div>
          <div className="amount-input-wrap">
            <span className="amount-input-prefix">$</span>
            <input className="amount-input" type="text" inputMode="numeric" value={displayAmount} onChange={handleAmountChange} />
          </div>
          {goalType.tip && (
            <div className="smart-tip">
              <span className="tip-icon">{"\uD83D\uDCA1"}</span>
              <span className="tip-text">{goalType.tip}</span>
            </div>
          )}
        </div>

        <div className="input-section">
          <div className="input-label">Target date</div>
          <select className="date-select" value={months} onChange={e => setMonths(Number(e.target.value))}>
            {dateOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
          <div className="date-duration">{formatDuration(months, goalType.id, user.age)}</div>
        </div>
      </div>
      <div className="screen-footer">
        <button className="btn-primary" disabled={!amount || amount <= 0 || months <= 0 || !goalName.trim()}
          onClick={() => onContinue({ ...goalType, goalName: goalName.trim(), targetAmount: amount, months, targetDate: addMonths(new Date(), months) })}>
          Choose account
        </button>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════ */
/*  Screen 3 — Account Selection                                     */
/* ══════════════════════════════════════════════════════════════════ */
function AccountSelection({ goalConfig, accounts, onBack, onContinue, onCreateAccount }) {
  const defaultIsNew = goalConfig.defaultAccount === "__new";
  const [selectedId, setSelectedId] = useState(defaultIsNew ? "__new" : goalConfig.defaultAccount);
  const [newAccountType, setNewAccountType] = useState(goalConfig.defaultNewAccountType || newAccountTypes[0]?.id || "rrsp");
  const [newAccountName, setNewAccountName] = useState(goalConfig.goalName || goalConfig.label);
  const [showNewAccountStep, setShowNewAccountStep] = useState(false);

  const isNew = selectedId === "__new";
  const selectedAcct = isNew ? null : accounts.find(a => a.id === selectedId);
  const currentBalance = selectedAcct ? selectedAcct.balance : 0;
  const monthly = goalConfig.months > 0 ? Math.ceil(Math.max(0, goalConfig.targetAmount - currentBalance) / goalConfig.months) : 0;
  const selectedNewType = newAccountTypes.find(t => t.id === newAccountType);

  const handleContinue = () => {
    if (isNew) {
      setShowNewAccountStep(true);
    } else {
      onContinue({ ...goalConfig, linkedAccountId: selectedId, linkedAccount: selectedAcct, monthlyContribution: Math.max(0, monthly) });
    }
  };

  const handleCreateAndContinue = () => {
    const label = selectedNewType.nameable && newAccountName.trim() ? newAccountName.trim() : selectedNewType.label;
    const newAcct = onCreateAccount(selectedNewType, label);
    onContinue({ ...goalConfig, linkedAccountId: newAcct.id, linkedAccount: newAcct, monthlyContribution: Math.ceil(goalConfig.targetAmount / goalConfig.months), isNewAccount: true });
  };

  if (showNewAccountStep) {
    return (
      <div className="account-selection-screen">
        <div className="top-nav">
          <button className="nav-btn" onClick={() => setShowNewAccountStep(false)}><BackIcon /></button>
          <span className="top-nav-title">Open new account</span>
          <span style={{ width: 44 }} />
        </div>
        <div className="page-content">
          <div className="new-account-notice">
            <span className="notice-icon">{"\u26A1"}</span>
            <span>This is a simplified demo — in the real app, opening an account involves identity verification, risk assessment, and regulatory disclosures.</span>
          </div>
          <p className="account-section-label">What type of account?</p>
          <div className="account-list">
            {newAccountTypes.map(t => (
              <div key={t.id} className={`selection-tile account-tile${newAccountType === t.id ? " selected" : ""}`} onClick={() => setNewAccountType(t.id)}>
                <div className="account-tile-info">
                  {t.id === goalConfig.defaultNewAccountType && <div className="recommended-badge">Recommended</div>}
                  <div className="account-tile-name">{t.label}</div>
                  <div className="account-tile-desc">{t.description}</div>
                </div>
                <div className={`radio-circle${newAccountType === t.id ? " active" : ""}`}>
                  {newAccountType === t.id && <div className="radio-dot" />}
                </div>
              </div>
            ))}
          </div>

          {selectedNewType?.nameable && (
            <div className="input-section" style={{ marginTop: 24 }}>
              <div className="input-label">Account name</div>
              <input className="name-input" type="text" value={newAccountName} onChange={e => setNewAccountName(e.target.value)} placeholder="e.g. Emergency fund" maxLength={30} />
            </div>
          )}
        </div>
        <div className="screen-footer">
          <button className="btn-primary" onClick={handleCreateAndContinue}>
            Open {selectedNewType?.nameable && newAccountName.trim() ? `"${newAccountName.trim()}"` : selectedNewType?.label} account
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="account-selection-screen">
      <div className="top-nav">
        <button className="nav-btn" onClick={onBack}><BackIcon /></button>
        <span className="top-nav-title">Link an account</span>
        <span style={{ width: 44 }} />
      </div>
      <div className="page-content">
        <p className="account-section-label">Which account should fund this goal?</p>
        <div className="account-list">
          {accounts.map(a => (
            <div key={a.id} className={`selection-tile account-tile${selectedId === a.id ? " selected" : ""}`} onClick={() => setSelectedId(a.id)}>
              <div className="account-tile-info">
                {!defaultIsNew && a.id === goalConfig.defaultAccount && <div className="recommended-badge">Recommended</div>}
                <div className="account-tile-name">{a.label}</div>
                <div className="account-tile-balance">{formatCurrency(a.balance)}</div>
              </div>
              <div className={`radio-circle${selectedId === a.id ? " active" : ""}`}>
                {selectedId === a.id && <div className="radio-dot" />}
              </div>
            </div>
          ))}
          <div className={`selection-tile account-tile new-account-tile${selectedId === "__new" ? " selected" : ""}`} onClick={() => setSelectedId("__new")}>
            <div className="account-tile-info">
              {defaultIsNew && <div className="recommended-badge">Recommended</div>}
              <div className="account-tile-name">+ Open a new account</div>
              <div className="account-tile-desc">RRSP, Non-registered, Chequing</div>
            </div>
            <div className={`radio-circle${selectedId === "__new" ? " active" : ""}`}>
              {selectedId === "__new" && <div className="radio-dot" />}
            </div>
          </div>
        </div>

        {!isNew && (
          <div className="contribution-calc">
            <div className="contribution-label">To stay on track, contribute</div>
            <div className="contribution-amount">{formatCurrencyShort(Math.max(0, monthly))}/mo</div>
            {currentBalance > 0 && (
              <div className="contribution-note">
                Starting from {formatCurrencyShort(currentBalance)} already in {selectedAcct.label}
              </div>
            )}
          </div>
        )}
        {isNew && (
          <div className="contribution-calc">
            <div className="contribution-label">To stay on track, contribute</div>
            <div className="contribution-amount">{formatCurrencyShort(Math.ceil(goalConfig.targetAmount / goalConfig.months))}/mo</div>
            <div className="contribution-note">Starting fresh in a new account</div>
          </div>
        )}
      </div>
      <div className="screen-footer">
        <button className="btn-primary" onClick={handleContinue}>
          {isNew ? "Choose account type" : "Review goal"}
        </button>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════ */
/*  Screen 4 — Summary & Confirmation                                */
/* ══════════════════════════════════════════════════════════════════ */
function GoalSummary({ goalConfig, onBack, onEdit, onConfirm }) {
  const [loading, setLoading] = useState(false);
  const acct = goalConfig.linkedAccount;
  const pct = acct ? Math.round((acct.balance / goalConfig.targetAmount) * 100) : 0;

  return (
    <div className="summary-screen">
      <div className="top-nav">
        <button className="nav-btn" onClick={onBack}><BackIcon /></button>
        <span className="top-nav-title">Review</span>
        <span style={{ width: 48 }} />
      </div>
      <div className="page-content">
        <div className="summary-icon">{goalConfig.icon}</div>
        <h1 className="summary-label">{goalConfig.goalName || goalConfig.label}</h1>
        <div className="card summary-card">
          <div className="summary-row">
            <span className="summary-row-label">Target amount</span>
            <span className="summary-row-value">{formatCurrencyShort(goalConfig.targetAmount)}</span>
          </div>
          <div className="summary-divider" />
          <div className="summary-row">
            <span className="summary-row-label">Target date</span>
            <span className="summary-row-value">{getMonthYear(goalConfig.targetDate)}</span>
          </div>
          <div className="summary-divider" />
          <div className="summary-row">
            <span className="summary-row-label">Monthly contribution</span>
            <span className="summary-row-value">{formatCurrencyShort(goalConfig.monthlyContribution)}/mo</span>
          </div>
          <div className="summary-divider" />
          <div className="summary-row">
            <span className="summary-row-label">Linked to</span>
            <span className="summary-row-value">{acct.label}{goalConfig.isNewAccount ? " (new)" : ` (${formatCurrency(acct.balance)})`}</span>
          </div>
        </div>
        {acct && acct.balance > 0 && (
          <div className="starting-balance-callout">
            You already have {formatCurrencyShort(acct.balance)} in your {acct.label} {"\u2014"} that's {pct}% of your goal!
          </div>
        )}
      </div>
      <div className="screen-footer summary-footer">
        <button className="btn-primary" onClick={() => { setLoading(true); setTimeout(onConfirm, 300); }}>
          {loading ? <span className="spinner" /> : "Create goal"}
        </button>
        <button className="text-button" onClick={onEdit}>Edit details</button>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════ */
/*  Screen 4b — Celebration                                          */
/* ══════════════════════════════════════════════════════════════════ */
function CelebrationOverlay({ onDone }) {
  useEffect(() => { const t = setTimeout(onDone, 2500); return () => clearTimeout(t); }, [onDone]);
  return (
    <motion.div className="celebration-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }} onClick={onDone}>
      <motion.div className="celebration-emoji" initial={{ scale: 0 }} animate={{ scale: [0, 1.1, 1] }} transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}>
        {"\uD83C\uDFAF"}
      </motion.div>
      <motion.h1 className="celebration-title" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        Goal created
      </motion.h1>
      <motion.p className="celebration-desc" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
        You're on your way. We'll track your progress and keep you updated.
      </motion.p>
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════════════════════ */
/*  Screen 5 — Goal Insights View                                    */
/* ══════════════════════════════════════════════════════════════════ */
function GoalInsightsView({ goal, onBack }) {
  return (
    <div className="insights-screen">
      <div className="top-nav">
        <button className="nav-btn" onClick={onBack}><BackIcon /></button>
        <span className="top-nav-title" />
        <button className="nav-btn" style={{ opacity: 0.35, fontSize: 18, letterSpacing: 2 }}>{"\u2022\u2022\u2022"}</button>
      </div>

      <div className="progress-ring-section">
        <ProgressRing percent={goal.progressPercent} />
        <div className="insights-goal-label">{goal.name || goal.label} {goal.icon}</div>
        <div className="insights-goal-progress">{formatCurrencyShort(goal.currentAmount)} of {formatCurrencyShort(goal.targetAmount)}</div>
        <div className="insights-status">
          <span className={goal.status === "on_track" ? "badge-on-track" : "badge-behind"}>
            {goal.status === "on_track" ? "On track" : "Needs attention"}
          </span>
        </div>
      </div>

      <div className="insights-cards">
        <div className="card">
          <div className="projection-card-title">At your current pace</div>
          <div className="projection-card-stat">
            You'll reach your goal by <strong>{getMonthYear(new Date(goal.projectedCompletion))}</strong>
          </div>
          <div className="projection-card-sub" style={{ color: goal.monthsAheadOrBehind > 0 ? "var(--ws-green-dark)" : goal.monthsAheadOrBehind === 0 ? "var(--ws-grey-500)" : "var(--ws-yellow)" }}>
            {goal.monthsAheadOrBehind > 0 ? `${goal.monthsAheadOrBehind} month${goal.monthsAheadOrBehind !== 1 ? "s" : ""} ahead of schedule` : goal.monthsAheadOrBehind === 0 ? "Right on schedule" : `${Math.abs(goal.monthsAheadOrBehind)} months behind schedule`}
          </div>
        </div>

        <div className="card">
          <div className="contribution-card-row">
            <div className="contribution-card-col">
              <span className="contribution-card-label">Monthly contribution</span>
              <span className="contribution-card-amount" style={{ color: "var(--ws-black)" }}>${formatNumber(goal.monthlyContribution)}</span>
            </div>
            <div className="contribution-card-col" style={{ textAlign: "right" }}>
              <span className="contribution-card-label">Recommended</span>
              <span className="contribution-card-amount" style={{ color: "var(--ws-green)" }}>${formatNumber(goal.monthlyContribution)}</span>
            </div>
          </div>
          <div className="contribution-card-link">
            <button className="text-button" style={{ fontSize: 13 }}>Set up auto-deposit {"\u2192"}</button>
          </div>
        </div>
      </div>

      <div className="insights-section-title">Insights</div>
      <div className="insights-cards">
        {goal.progressPercent >= 50 && (
          <div className="insight-card green">{"\uD83C\uDF89"} You've passed the halfway mark! You've saved over {formatCurrencyShort(goal.currentAmount)} toward your {goal.name || goal.label}.</div>
        )}
        {goal.progressPercent < 50 && goal.progressPercent > 0 && (
          <div className="insight-card green">{"\uD83D\uDE80"} You're off to a great start with {formatCurrencyShort(goal.currentAmount)} saved. Keep it up!</div>
        )}
        {goal.progressPercent === 0 && (
          <div className="insight-card grey">{"\uD83D\uDCA1"} Make your first deposit to get started. Even small amounts add up over time.</div>
        )}
        <div className="insight-card grey">{"\uD83D\uDCC8"} Your goal timeline is {goal.monthsRemaining} months out. Staying consistent matters more than timing the market.</div>
      </div>

      <div className="insights-actions">
        <button className="btn-secondary">Adjust goal</button>
        <button className="btn-primary">Make a deposit</button>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════ */
/*  App Router                                                       */
/* ══════════════════════════════════════════════════════════════════ */
export default function App() {
  const [screen, setScreen] = useState("home");
  const [prevScreen, setPrevScreen] = useState(null);
  const [goals, setGoals] = useState([]);
  const [accounts, setAccounts] = useState(initialAccounts);
  const [promptDismissed, setPromptDismissed] = useState(false);
  const [selectedGoalType, setSelectedGoalType] = useState(null);
  const [goalConfig, setGoalConfig] = useState(null);
  const [selectedAccount, setSelectedAccount] = useState(null);
  const [viewingGoal, setViewingGoal] = useState(null);
  const [showPinPopup, setShowPinPopup] = useState(null);
  const [pinPopupSeen, setPinPopupSeen] = useState(false);

  const addAccount = (newAcct) => {
    setAccounts(prev => [...prev, newAcct]);
    return newAcct;
  };

  const go = (next) => { setPrevScreen(screen); setScreen(next); };

  const handleConfirm = () => {
    const acct = goalConfig.linkedAccount;
    const pct = Math.round((acct.balance / goalConfig.targetAmount) * 1000) / 10;
    const aheadMonths = pct > 0 ? Math.max(1, Math.round((pct / 100) * goalConfig.months * 0.1)) : 0;
    const newGoal = {
      id: Date.now(),
      type: goalConfig.id, label: goalConfig.label, icon: goalConfig.icon,
      name: goalConfig.goalName || goalConfig.label,
      targetAmount: goalConfig.targetAmount, currentAmount: acct.balance,
      linkedAccount: goalConfig.linkedAccountId,
      linkedAccountLabel: acct.label,
      targetDate: goalConfig.targetDate.toISOString().split("T")[0],
      monthlyContribution: goalConfig.monthlyContribution,
      projectedCompletion: goalConfig.targetDate.toISOString().split("T")[0],
      status: "on_track",
      progressPercent: pct,
      monthsRemaining: goalConfig.months, monthsAheadOrBehind: aheadMonths,
      pinned: false,
    };
    setGoals(prev => [...prev, newGoal]);
    // Store the linked account so celebration can navigate to it
    setSelectedAccount(acct);
    go("celebration");
  };

  const handlePin = (goal) => {
    if (!pinPopupSeen && !goal.pinned) {
      setShowPinPopup(goal);
    } else {
      togglePin(goal);
    }
  };

  const togglePin = (goal) => {
    setGoals(prev => prev.map(g =>
      g.id === goal.id ? { ...g, pinned: !g.pinned } : g
    ));
  };

  const confirmPin = () => {
    setPinPopupSeen(true);
    togglePin(showPinPopup);
    setShowPinPopup(null);
  };

  const wrap = (key, variants, children) => (
    <motion.div key={key} {...variants} transition={transition} style={{ minHeight: "100%", background: "white" }}>
      {children}
    </motion.div>
  );

  return (
    <div className="demo-layout">
      <div className="demo-guide">
        <h1 className="demo-title">Goal Setting</h1>
        <p className="demo-subtitle">Wealthsimple feature prototype</p>
        <div className="demo-checklist">
          <div className="demo-checklist-title">Try it out</div>
          <label className="demo-check"><input type="checkbox" /><span>Tap "Set a goal" and create your first goal</span></label>
          <label className="demo-check"><input type="checkbox" /><span>Open the linked account to see your goal there</span></label>
          <label className="demo-check"><input type="checkbox" /><span>Pin the goal to your home page</span></label>
          <label className="demo-check"><input type="checkbox" /><span>View goal insights and track your progress</span></label>
          <label className="demo-check"><input type="checkbox" /><span>Create a second goal from "For you"</span></label>
        </div>
        <div className="demo-meta">
          Built with React + Framer Motion
        </div>
      </div>
    <div className="phone-device">
      <div className="phone-btn phone-btn-silent"></div>
      <div className="phone-btn phone-btn-volup"></div>
      <div className="phone-btn phone-btn-voldown"></div>
      <div className="phone-btn phone-btn-power"></div>
    <div className="phone-frame">
      <div className="phone-screen">
        <AnimatePresence mode="wait">
          {screen === "home" && (
            <motion.div key="home" {...fadeIn} transition={{ duration: 0.25 }} style={{ minHeight: "100%" }}>
              <HomeFeed
                goals={goals}
                accounts={accounts}
                promptDismissed={promptDismissed}
                onDismissPrompt={() => setPromptDismissed(true)}
                onCreateGoal={() => go("types")}
                onViewGoal={(g) => { setViewingGoal(g); go("insights"); }}
                onViewAccount={(acct) => { setSelectedAccount(acct); go("account-detail"); }}
              />
            </motion.div>
          )}
          {screen === "account-detail" && selectedAccount && wrap("account-detail", slideRight,
            selectedAccount.type === "Spending"
              ? <ChequingAccountView account={selectedAccount} goals={goals} onBack={() => go("home")} onViewGoal={(g) => { setViewingGoal(g); go("insights"); }} onPin={handlePin} />
              : <InvestmentAccountView account={selectedAccount} goals={goals} onBack={() => go("home")} onViewGoal={(g) => { setViewingGoal(g); go("insights"); }} onPin={handlePin} />
          )}
          {screen === "types" && wrap("types", slideUp,
            <GoalTypeSelection onClose={() => go("home")} onSelect={gt => { setSelectedGoalType(gt); go("details"); }} />
          )}
          {screen === "details" && wrap("details", prevScreen === "account" ? slideLeft : slideRight,
            <GoalDetailsInput goalType={selectedGoalType} onBack={() => go("types")} onContinue={c => { setGoalConfig(c); go("account"); }} />
          )}
          {screen === "account" && wrap("account", prevScreen === "summary" ? slideLeft : slideRight,
            <AccountSelection goalConfig={goalConfig} accounts={accounts} onBack={() => go("details")} onContinue={c => { setGoalConfig(c); go("summary"); }} onCreateAccount={(type, label) => {
              const newAcct = { id: `${type.id}-${Date.now()}`, label: label || type.label, type: type.type, balance: 0, gainAmount: 0, gainPercent: 0, availableCAD: 0, availableUSD: 0, isNew: true };
              addAccount(newAcct);
              return newAcct;
            }} />
          )}
          {screen === "summary" && wrap("summary", slideRight,
            <GoalSummary goalConfig={goalConfig} onBack={() => go("account")} onEdit={() => go("details")} onConfirm={handleConfirm} />
          )}
          {screen === "celebration" && (
            <motion.div key="celebration" {...fadeIn} transition={{ duration: 0.4 }} style={{ position: "absolute", inset: 0, zIndex: 100 }}>
              <CelebrationOverlay onDone={() => {
                setSelectedGoalType(null);
                setGoalConfig(null);
                go("account-detail");
              }} />
            </motion.div>
          )}
          {screen === "insights" && viewingGoal && wrap("insights", slideRight,
            <GoalInsightsView goal={viewingGoal} onBack={() => {
              if (prevScreen === "account-detail") go("account-detail");
              else go("home");
            }} />
          )}
        </AnimatePresence>

        {/* Pin popup overlay */}
        <AnimatePresence>
          {showPinPopup && (
            <PinPopup onConfirm={confirmPin} onCancel={() => setShowPinPopup(null)} />
          )}
        </AnimatePresence>
      </div>
      <BottomNav />
    </div>
    </div>
    </div>
  );
}
