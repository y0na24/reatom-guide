export const getPaginationInfo = (
  totalTasks: number,
  currentPage: number,
  pageSize: number,
) => {
  if (totalTasks === 0) return "No tasks";

  const start = (currentPage - 1) * pageSize + 1;
  if (currentPage < 1 || start > totalTasks) return "No tasks on this page";

  const end = Math.min(currentPage * pageSize, totalTasks);

  return `${start}–${end} of ${totalTasks}`;
};
