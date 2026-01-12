import {
  FaUsers,
  FaMale,
  FaFemale,
  FaUserAlt,
  FaBookReader,
  FaFire,
} from "react-icons/fa";
import "../styles/summaryCards.css";


export default function SummaryCards({ summary }) {
  const cards = [
    {
      label: "Total Learner enrolled",
      value: summary.totalLearners,
      color: "#4f8cff",
      icon: <FaUsers />,
    },
    {
      label: "Male",
      value: summary.male,
      color: "#3b82f6",
      icon: <FaMale />,
    },
    {
      label: "Female",
      value: summary.female,
      color: "#ec4899",
      icon: <FaFemale />,
    },
    {
      label: "Others",
      value: summary.others,
      color: "#a855f7",
      icon: <FaUserAlt />,
    },
    {
      label: "Active Learners",
      value: summary.activeLearners,
      color: "#10b981",
      icon: <FaBookReader />,
    },
    {
      label: "Engaged Learners",
      value: summary.engagedLearners,
      color: "#f59e0b",
      icon: <FaFire />,
    },
  ];

  return (
    <div className="kpi-grid">
      {cards.map((card) => (
        <div className="kpi-card" key={card.label}>
          <div
            className="kpi-bar"
            style={{ backgroundColor: card.color }}
          ></div>

          <div className="kpi-content">
            <div
              className="kpi-icon"
              style={{ color: card.color }}
            >
              {card.icon}
            </div>

            <div className="kpi-label">{card.label}</div>

            <div className="kpi-value">
              {card.value.toLocaleString()}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
