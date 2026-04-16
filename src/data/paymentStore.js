const STORAGE_KEY = "coding-campuz-payment-reports";

const safeParse = (value) => {
  if (!value) return null;
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
};

const toLocalDateKey = (date = new Date()) => {
  const offsetMs = date.getTimezoneOffset() * 60 * 1000;
  const local = new Date(date.getTime() - offsetMs);
  return local.toISOString().slice(0, 10);
};

const normalizeReport = (report) => {
  if (!report || typeof report !== "object") return null;
  if (!report.id || !report.amount || !report.courseTitle) return null;
  return {
    id: String(report.id),
    name: report.name ? String(report.name) : "",
    email: report.email ? String(report.email) : "",
    contactNumber: report.contactNumber ? String(report.contactNumber) : "",
    whatsappNumber: report.whatsappNumber ? String(report.whatsappNumber) : "",
    courseId: report.courseId ? String(report.courseId) : "",
    courseTitle: String(report.courseTitle),
    amount: Number(report.amount),
    paymentId: report.paymentId ? String(report.paymentId) : String(report.id),
    dateKey: report.dateKey ? String(report.dateKey) : toLocalDateKey(),
    timestamp: report.timestamp ? Number(report.timestamp) : Date.now(),
  };
};

export const getPaymentReports = () => {
  if (typeof window === "undefined") return [];
  const raw = safeParse(window.localStorage.getItem(STORAGE_KEY));
  if (!Array.isArray(raw)) return [];
  return raw.map(normalizeReport).filter(Boolean);
};

export const addPaymentReport = (report) => {
  if (typeof window === "undefined") return [];
  const normalized = normalizeReport(report);
  if (!normalized) return getPaymentReports();
  const existing = getPaymentReports();
  const next = [normalized, ...existing.filter((item) => item.id !== normalized.id)];
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
};

export const clearPaymentReports = () => {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
};

export const formatCurrency = (value) => {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) return "?0";
  return `?${numeric.toLocaleString("en-IN")}`;
};

export const formatReportDate = (timestamp) => {
  if (!timestamp) return "";
  try {
    return new Date(timestamp).toLocaleString();
  } catch {
    return "";
  }
};

export const getLocalDateKey = toLocalDateKey;
