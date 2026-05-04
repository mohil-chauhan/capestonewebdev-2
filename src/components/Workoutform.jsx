import { useState } from "react";

function WorkoutForm({ setWorkouts }) {
  const [name, setName] = useState("");
  const [duration, setDuration] = useState("");

  const handleSubmit = () => {
    if (!name || !duration) return;

    const newWorkout = {
      id: Date.now(),
      name,
      duration,
    };

    setWorkouts(prev => [...prev, newWorkout]);

    setName("");
    setDuration("");
  };

  return (
    <div>
      <h2>Add Workout</h2>

      <input
        type="text"
        placeholder="Workout Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Duration"
        value={duration}
        onChange={(e) => setDuration(e.target.value)}
      />

      <button onClick={handleSubmit}>Add</button>
    </div>
  );
}

export default WorkoutForm;