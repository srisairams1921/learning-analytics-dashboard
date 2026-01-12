
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'

export default function AssessmentDonut({ data }) {
  const chartData = [
    { name: 'Completed', value: data.completedPercent },
    { name: 'Not Completed', value: data.notCompletedPercent },
  ]
  const colors = ['#0984e3', '#fdcb6e']
  return (
    <div className="card">
      <h4>Assessment Completion</h4>
      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie data={chartData} dataKey="value" innerRadius={60} outerRadius={90}>
            {chartData.map((_, i) => <Cell key={i} fill={colors[i]} />)}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
