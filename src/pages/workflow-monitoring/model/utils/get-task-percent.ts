export const getTaskPercent = (total: number, done: number) => {
  return total > 0 ? ((done / total) * 100).toFixed(1) : "0";
};
