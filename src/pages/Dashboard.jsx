import { useState } from "react";
import "./Dashboard.css";
import gymImg from "../assets/gym.jpg";

function Dashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <div className="dashboard-layout">
      <div className="sidebar">
        <h2 className="logo">
          FITNESS <br /> TRACKER
        </h2>

        <ul>
          <li className={activeTab === "dashboard" ? "active" : ""} onClick={() => setActiveTab("dashboard")}>Dashboard / Home</li>
          <li className={activeTab === "stats" ? "active" : ""} onClick={() => setActiveTab("stats")}>Stats / Progress</li>
          <li className={activeTab === "exercise" ? "active" : ""} onClick={() => setActiveTab("exercise")}>Exercises / Workout</li>
          <li className={activeTab === "history" ? "active" : ""} onClick={() => setActiveTab("history")}>History / Records</li>
          <li className={activeTab === "achievements" ? "active" : ""} onClick={() => setActiveTab("achievements")}>Achievements / Goals</li>
        </ul>
      </div>

      <div className="main-content">
        {activeTab === "dashboard" && (
          <>
            <div className="hero">
              <div className="hero-text">
                <p>Welcome Back </p>
                <h1>Unleash Your Potential</h1>
                <span>Track workouts, monitor progress and become stronger.</span>
              </div>
              <img src={gymImg} alt="gym" />
            </div>

            <div className="stats">
              <div className="card stat-card"><p>Total Workouts</p><h2>12</h2><span>+2 this week</span></div>
              <div className="card stat-card"><p>Calories Burned</p><h2>2450</h2><span>+320 today</span></div>
              <div className="card stat-card"><p>Progress</p><h2>68%</h2><span>Keep pushing</span></div>
              <div className="card stat-card"><p>Workout Time</p><h2>18h</h2><span>+1.5h today</span></div>
            </div>
          </>
        )}

        {activeTab === "stats" && (
          <div className="stats-page">
            <h1>Stats & Progress</h1>
            <div className="stats">
              <div className="card stat-card"><p>Weight</p><h2>72kg</h2><span>-3kg this month</span></div>
              <div className="card stat-card"><p>BMI</p><h2>23.4</h2><span>Healthy</span></div>
              <div className="card stat-card"><p>Body Fat</p><h2>16%</h2><span>Improving</span></div>
              <div className="card stat-card"><p>Muscle Gain</p><h2>+2kg</h2><span>Great progress</span></div>
            </div>
          </div>
        )}

        {activeTab === "exercise" && (
          <div className="workout-section">
            <h1>Exercises / Workout</h1>
            <div className="workout-grid">
              <div className="workout-card">Back</div>
              <div className="workout-card">Chest</div>
              <div className="workout-card">Shoulders</div>
              <div className="workout-card">Biceps</div>
              <div className="workout-card">Triceps</div>
              <div className="workout-card">Legs</div>
            </div>
          </div>
        )}

        {activeTab === "history" && (
          <div className="workout-section">
            <h1>History / Records</h1>
            <div className="card"><p>Monday - Chest Workout</p></div>
            <div className="card"><p>Tuesday - Back Workout</p></div>
            <div className="card"><p>Wednesday - Leg Workout</p></div>
          </div>
        )}

        {activeTab === "achievements" && (
          <div className="workout-section">
            <h1>Achievements / Goals</h1>
            <div className="card"><p> Completed 30 workouts</p></div>
            <div className="card"><p> Burned 10,000 calories</p></div>
            <div className="card"><p> Goal: Reach 70kg</p></div>
          </div>
        )}
      </div>
    </div>
)};


export default Dashboard;
