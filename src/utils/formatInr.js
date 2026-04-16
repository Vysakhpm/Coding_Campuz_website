export const formatInr = (value) => {
  const numeric = Number(value);
  if (!Number.isFinite(numeric) || numeric <= 0) return null;
  return `INR ${numeric.toLocaleString("en-IN")}`;
};

export const calculateSavings = (original, offer) => {
  const originalValue = Number(original);
  const offerValue = Number(offer);
  if (!Number.isFinite(originalValue) || !Number.isFinite(offerValue)) return null;
  if (originalValue <= offerValue) return null;
  return originalValue - offerValue;
};
