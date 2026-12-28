import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const AXIS_TEXT = { fill: "white", fontSize: 13 };

function WeeklyChart({ data }) {
  if (data.length === 0) return <p>No data from the last 7 days</p>;

  const description = data
    .map(
      ({ date, calorieIntake, calorieBurned }) =>
        `${date}: ${calorieIntake} eaten, ${calorieBurned} burned`
    )
    .join("; ");

  return (
    <div role="img" aria-label={`Calories in the last 7 days. ${description}`}>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data} accessibilityLayer={false} aria-hidden="true">
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" tick={AXIS_TEXT} />
          <YAxis tick={AXIS_TEXT} />
          <Tooltip labelStyle={{ color: "black" }} cursor={{ fillOpacity: 0.15 }} />
          <Legend
            formatter={(name) => <span className="legend-label">{name}</span>}
          />
          <Bar
            dataKey="calorieIntake"
            fill="#8884d8"
            maxBarSize={34}
            isAnimationActive={false}
          />
          <Bar
            dataKey="calorieBurned"
            fill="#82ca9d"
            maxBarSize={34}
            isAnimationActive={false}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default WeeklyChart;
