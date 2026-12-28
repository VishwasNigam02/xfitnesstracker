import { Cell, Legend, Pie, PieChart, ResponsiveContainer } from "recharts";

const RADIAN = Math.PI / 180;

// Writes the percentage inside each slice
const renderLabel = ({ cx, cy, midAngle, outerRadius, percent }) => {
  if (!percent) return null;

  const radius = outerRadius * 0.6;
  return (
    <text
      x={cx + radius * Math.cos(-midAngle * RADIAN)}
      y={cy + radius * Math.sin(-midAngle * RADIAN)}
      fill="white"
      fontSize={14}
      fontWeight={600}
      textAnchor="middle"
      dominantBaseline="central"
    >
      {`${Math.round(percent * 100)}%`}
    </text>
  );
};

function OverallChart({ totals }) {
  const data = [
    { name: "Intake", value: totals.intake, color: "#9f00ff" },
    { name: "Burned", value: totals.burned, color: "#ff9203" },
  ];

  return (
    <div
      role="img"
      aria-label={`Total calories: ${totals.intake} eaten, ${totals.burned} burned`}
    >
      <ResponsiveContainer width="100%" height={230}>
        <PieChart accessibilityLayer={false} aria-hidden="true">
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            outerRadius={80}
            label={renderLabel}
            labelLine={false}
            rootTabIndex={-1}
            isAnimationActive={false}
          >
            {data.map(({ name, color }) => (
              <Cell key={name} fill={color} />
            ))}
          </Pie>
          <Legend
            iconType="rect"
            formatter={(name) => <span className="legend-label">{name}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default OverallChart;
