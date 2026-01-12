import { useEffect, useState } from "react";
import TopBar from "./components/TopBar";

import SummaryCards from "./components/SummaryCards";
import CourseProgressChart from "./components/CourseProgressChart";
import PassStatsChart from "./components/PassStatsChart";
import AssessmentDonut from "./components/AssessmentDonut";
import GradeBreakdownPie from "./components/GradeBreakdownPie";
import DistrictRanking from "./components/DistrictRanking";

import "./styles/styles.css";


export default function App() {
  
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );

 
  const [year, setYear] = useState("2024");

  
  const [period, setPeriod] = useState("Monthly");
  const [district, setDistrict] = useState("All District");

  
  const [data, setData] = useState(null);

  
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  
  useEffect(() => {
    fetch(`/data/dashboard_${year}.json`)
      .then((res) => res.json())
      .then((json) => setData(json))
      .catch((err) => console.error("Failed to load data:", err));
  }, [year]);

  if (!data) {
    return <div className="loading">Loading...</div>;
  }

  
  const filteredCourseProgress =
    district === "All District"
      ? data.courseProgress
      : data.courseProgress.filter(
          (item) => item.district === district
        );

  const filteredDistrictRanking =
    district === "All District"
      ? data.districtRanking
      : {
          ...data.districtRanking,
          districts: data.districtRanking.districts.filter(
            (d) => d.district === district
          ),
        };

 
  return (
    <div className="app">
     
      <TopBar
        period={period}
        setPeriod={setPeriod}
        district={district}
        setDistrict={setDistrict}
      />

     
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          gap: "10px",
          marginBottom: "16px",
        }}
      >
        <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
          {theme === "light" ? "Dark Mode" : "Light Mode"}
        </button>

        <select value={year} onChange={(e) => setYear(e.target.value)}>
          <option value="2024">2024</option>
          <option value="2025">2025</option>
        </select>
      </div>

      
      <SummaryCards summary={data.summary} />

      
      <div className="grid-2">
        <CourseProgressChart data={filteredCourseProgress} />
        <PassStatsChart data={data.passStats} />
      </div>

      <div className="grid-2">
        <AssessmentDonut data={data.assessmentCompletion} />
        <GradeBreakdownPie data={data.gradeBreakdown} />
      </div>

      
      <DistrictRanking data={filteredDistrictRanking} />
    </div>
  );
}
