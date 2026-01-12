import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const COLORS = [
  "#7ec3ff", 
  "#00c49f", 
  "#ffb677", 
  "#ff7a7a", 
  "#e6f2ff", 
];

export default function GradeBreakdownPie({ data = {} }) {
 
  const chartData = [
    { name: "A - Grade (>80)", value: data.A ?? 48 },
    { name: "B - Grade (>60)", value: data.B ?? 32 },
    { name: "C - Grade (>50)", value: data.C ?? 35 },
    { name: "D - Grade (>30)", value: data.D ?? 13 },
    { name: "E - Grade (0)", value: data.E ?? 12 },
  ];

  const renderLabel = ({
    cx,
    cy,
    midAngle,
    outerRadius,
    percent,
  }) => {
    const RADIAN = Math.PI / 180;
    const radius = outerRadius + 14;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text
        x={x}
        y={y}
        fill="#000"
        textAnchor={x > cx ? "start" : "end"}
        dominantBaseline="central"
        fontSize={13}
        fontWeight={600}
      >
        {`${Math.round(percent * 100)}%`}
      </text>
    );
  };

  return (
    <div className="card">
      <h4>Learners Details Breakdown</h4>

    
      <div
        style={{
          display: "flex",
          alignItems: "center",
          height: "300px", 
          width: "100%",
        }}
      >
      
        <div style={{ width: "60%", height: "100%" }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                dataKey="value"
                cx="50%"
                cy="50%"
                outerRadius={95}
                label={renderLabel}
                labelLine={false}
              >
                {chartData.map((_, index) => (
                  <Cell key={index} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

       
        <div style={{ width: "40%", paddingLeft: "20px" }}>
          {chartData.map((item, index) => (
            <div
              key={item.name}
              style={{
                display: "flex",
                alignItems: "center",
                marginBottom: "12px",
                fontSize: "14px",
              }}
            >
              <span
                style={{
                  width: "12px",
                  height: "12px",
                  backgroundColor: COLORS[index],
                  borderRadius: "4px",
                  marginRight: "8px",
                }}
              />
              {item.name}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
