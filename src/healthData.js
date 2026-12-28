const DAYS_IN_CHART = 7;

// Formats a date like the date input does, such as 2025-04-02.
// toISOString isn't used because it gives the UTC date, not the local one.
const formatDate = (date) => {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
};

const sumOf = (records, key) =>
  records.reduce((sum, record) => sum + Number(record[key]), 0);

export const getTotals = (records) => ({
  intake: sumOf(records, "calorieIntake"),
  burned: sumOf(records, "calorieBurned"),
});

// Returns one entry per day for the last 7 calendar days, today included.
// Days without records are left out, and records on the same day are added up.
export const getWeeklyTotals = (records) => {
  const today = new Date();
  const firstDay = new Date(today);
  firstDay.setDate(today.getDate() - (DAYS_IN_CHART - 1));

  // Dates in this format sort correctly as plain text
  const from = formatDate(firstDay);
  const to = formatDate(today);
  const dates = records
    .map((record) => record.date)
    .filter((date) => date >= from && date <= to);

  return [...new Set(dates)].sort().map((date) => {
    const { intake, burned } = getTotals(
      records.filter((record) => record.date === date)
    );
    return { date, calorieIntake: intake, calorieBurned: burned };
  });
};
