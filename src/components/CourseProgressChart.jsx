
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts'

export default function CourseProgressChart({ data }) {
  return (
    <div className="card">
      <h4>Course Progress Rate</h4>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <XAxis dataKey="district" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="below" fill="#ff7675" />
          <Bar dataKey="average" fill="#55efc4" />
          <Bar dataKey="good" fill="#74b9ff" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
