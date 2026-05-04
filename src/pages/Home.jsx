import { useState, useEffect } from "react";
import WorkoutForm from "../components/workoutform";
import WorkoutList from "../components/Workoutlist";

function Home() {
  const [workouts, setWorkouts] = useState([]);

  
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("workouts"));
    if (saved) setWorkouts(saved);
  }, []);

  
  useEffect(() => {
    localStorage.setItem("workouts", JSON.stringify(workouts));
  }, [workouts]);

  return (
  <div style={{ maxWidth: "600px", margin: "auto", padding: "20px" }}>
    <h1>Fitness Tracker </h1>
    <WorkoutForm setWorkouts={setWorkouts} />
    <WorkoutList workouts={workouts} setWorkouts={setWorkouts} />
  </div>
  );
}

export default Ho