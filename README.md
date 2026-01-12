
# Learning Analytics Dashboard

A **Learning Analytics Dashboard** built using **React (Vite)** and **Recharts** to visualize learner enrollment, course progress, assessment performance, grade distribution, and district-level rankings.

---

## 🚀 Features

- Summary KPI cards (Total, Male, Female, Active, Engaged learners)
- Course progress rate by district
- Pass percentage visualization
- Assessment completion donut chart
- Grade-wise learner breakdown (A–E)
- District ranking comparison
- District & year filtering
- Light / Dark mode support

---

## 🛠 Tech Stack

- **React (Vite)**
- **JavaScript (ES6+)**
- **Recharts**
- **CSS (modular folder structure)**

---

## 📁 Project Structure

```text
learning-analytics-dashboard/
│
├── public/
│   └── data/
│       ├── dashboard_2024.json
│       └── dashboard_2025.json
│
├── src/
│   ├── components/
│   │   ├── AssessmentDonut.jsx
│   │   ├── CourseProgressChart.jsx
│   │   ├── DistrictRanking.jsx
│   │   ├── GradeBreakdownPie.jsx
│   │   ├── PassStatsChart.jsx
│   │   ├── SummaryCards.jsx
│   │   └── TopBar.jsx
│   │
│   ├── styles/
│   │   ├── dashboard.css
│   │   ├── summaryCards.css
│   │   └── topbar.css
│   │
│   ├── App.jsx
│   ├── main.jsx
│
├── screenshots/
│   ├── dashboard-light.png
│   ├── dashboard-dark.png
│   └── district-filter.png
│
├── index.html
├── package.json
├── vite.config.js
└── README.md
