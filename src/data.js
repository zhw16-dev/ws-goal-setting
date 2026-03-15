export const user = {
  name: "Will",
  age: 22,
  totalWealth: 34095.42,
  allTimeGain: 1940.58,
  allTimeGainPercent: 6.03,
};

export const accounts = [
  {
    id: "chequing", label: "Chequing", type: "Spending",
    balance: 3819.86,
    cardNumber: "4519",
    interest: { month: "March", amount: 3.41, rate: 2.25 },
    activity: [
      { date: "MARCH 13, 2026", name: "RBC Direct Dep", desc: "Direct deposit", amount: 2145.30 },
      { date: "MARCH 10, 2026", name: "Loblaws", desc: "Purchase", amount: -67.82 },
      { date: "MARCH 8, 2026", name: "Netflix", desc: "Purchase", amount: -16.49 },
      { date: "MARCH 4, 2026", name: "TTC Monthly Pass", desc: "Purchase", amount: -156.00 },
      { date: "FEBRUARY 27, 2026", name: "RBC Direct Dep", desc: "Direct deposit", amount: 2145.30 },
    ],
  },
  {
    id: "tfsa", label: "TFSA", type: "TFSA",
    balance: 14230.71, gainAmount: 1138.46, gainPercent: 8.70,
    availableCAD: 0.00, availableUSD: 0.00,
  },
  {
    id: "fhsa", label: "FHSA", type: "FHSA",
    balance: 16044.85, gainAmount: 802.12, gainPercent: 5.26,
    availableCAD: 0.00, availableUSD: 0.00,
  },
];

export const newAccountTypes = [
  { id: "rrsp", label: "RRSP", type: "RRSP", description: "Tax-deferred retirement savings", nameable: false },
  { id: "non-registered", label: "Non-registered", type: "Non-registered", description: "Flexible investing, no contribution limits", nameable: false },
  { id: "chequing", label: "Chequing", type: "Spending", description: "Everyday spending & saving", nameable: true },
];

export const goalTypes = [
  {
    id: "emergency",
    label: "Emergency fund",
    icon: "\uD83D\uDEE1\uFE0F",
    description: "3\u20136 months of expenses",
    defaultAmount: 15000,
    defaultMonths: 18,
    defaultAccount: "__new",
    defaultNewAccountType: "chequing",
    tip: "Most advisors recommend 3\u20136 months of essential expenses. A dedicated account helps you avoid dipping into it.",
  },
  {
    id: "home",
    label: "Home down payment",
    icon: "\uD83C\uDFE0",
    description: "Save for your first home",
    defaultAmount: 40000,
    defaultMonths: 60,
    defaultAccount: "fhsa",
    tip: "The FHSA lets you save up to $40,000 lifetime ($8,000/year) tax-free for your first home. Pair it with a TFSA once you hit the cap.",
  },
  {
    id: "retirement",
    label: "Retirement",
    icon: "\u2615\uFE0F",
    description: "Build long-term wealth",
    defaultAmount: 1000000,
    defaultMonths: 480,
    defaultAccount: "__new",
    defaultNewAccountType: "rrsp",
    tip: "An RRSP lets you defer taxes on contributions until retirement, when you'll likely be in a lower tax bracket. You can contribute up to 18% of earned income.",
  },
  {
    id: "travel",
    label: "Travel",
    icon: "\u2708\uFE0F",
    description: "Fund your next adventure",
    defaultAmount: 3000,
    defaultMonths: 10,
    defaultAccount: "__new",
    defaultNewAccountType: "chequing",
    tip: null,
  },
  {
    id: "custom",
    label: "Something else",
    icon: "\u2726",
    description: "Set your own goal",
    defaultAmount: 5000,
    defaultMonths: 12,
    defaultAccount: "tfsa",
    tip: null,
  },
];

export function formatCurrency(amount) {
  return new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency: "CAD",
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatCurrencyShort(amount) {
  return "$" + new Intl.NumberFormat("en-CA", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatNumber(n) {
  return new Intl.NumberFormat("en-CA").format(n);
}

export function formatCurrencyExact(amount) {
  return new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency: "CAD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function getMonthYear(date) {
  return date.toLocaleDateString("en-CA", { month: "long", year: "numeric" });
}

export function addMonths(date, months) {
  const d = new Date(date);
  d.setMonth(d.getMonth() + months);
  return d;
}

export function generateDateOptions() {
  const options = [];
  const now = new Date();
  for (let i = 3; i <= 600; i++) {
    const d = addMonths(now, i);
    const dateStr = getMonthYear(d);
    let label;
    if (i < 24) {
      label = `${i} month${i !== 1 ? "s" : ""} (${dateStr})`;
    } else {
      const years = Math.floor(i / 12);
      const rem = i % 12;
      if (rem === 0) {
        label = `${years} years (${dateStr})`;
      } else {
        label = `${years}y ${rem}m (${dateStr})`;
      }
    }
    options.push({ value: i, label });
  }
  return options;
}

export function formatDuration(months, goalTypeId, userAge) {
  let base;
  if (months < 24) {
    base = `${months} month${months !== 1 ? "s" : ""} from now`;
  } else {
    const years = Math.floor(months / 12);
    const rem = months % 12;
    if (rem === 0) {
      base = `${years} year${years !== 1 ? "s" : ""} from now`;
    } else {
      base = `${years} year${years !== 1 ? "s" : ""}, ${rem} month${rem !== 1 ? "s" : ""} from now`;
    }
  }
  if (goalTypeId === "retirement" && userAge) {
    const ageAtGoal = userAge + Math.round(months / 12);
    base += ` (age ${ageAtGoal})`;
  }
  return base;
}

export function monthsDiff(from, to) {
  return (to.getFullYear() - from.getFullYear()) * 12 + (to.getMonth() - from.getMonth());
}
