import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function PassStatsChart({ data }) {
  const total = data.overallLearners;

  const chartData = [
    {
      name: "Overall Learners",
      value: 100,
    },
    {
      name: "Assessment taken",
      value: (data.assessmentTaken / total) * 100,
    },
    {
      name: "Passed",
      value: (data.passed / total) * 100,
    },
    {
      name: "Failed",
      value: (data.failed / total) * 100,
    },
  ];

  return (
    <div className="card">
      <h4>Pass Percentage</h4>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData} layout="vertical">
          <XAxis
            type="number"
            domain={[0, 100]}
            tickFormatter={(v) => `${Math.round(v)}%`}
            label={{
              value: "Performance",
              position: "insideBottom",
              offset: -5,
            }}
          />
          <YAxis type="category" dataKey="name" />
          <Tooltip formatter={(v) => `${v.toFixed(1)}%`} />
          <Bar dataKey="value" fill="#14b8a6" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
