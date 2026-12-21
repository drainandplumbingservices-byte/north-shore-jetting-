/** Format YYYY-MM-DD without using Date (Cache Components safe). */
export function formatUsDate(isoDate: string) {
  const [year, month, day] = isoDate.split("-").map(Number);
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  if (!year || !month || !day || month < 1 || month > 12) return isoDate;
  return `${months[month - 1]} ${day}, ${year}`;
}

export function formatUsDateShort(isoDate: string) {
  const [year, month, day] = isoDate.split("-").map(Number);
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  if (!year || !month || !day || month < 1 || month > 12) return isoDate;
  return `${months[month - 1]} ${day}, ${year}`;
}
