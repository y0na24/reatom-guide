export const getTaskPercent = (total: number, done: number) => {
  if (total <= 0) return "0";

  const count = Math.min(total, Math.max(0, done));
  return ((count / total) * 100).toFixed(1);
};
