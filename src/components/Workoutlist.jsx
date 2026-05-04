function WorkoutList({ workouts, setWorkouts }) {

  const handleDelete = (id) => {
    const updated = workouts.filter((w) => w.id !== id);
    setWorkouts(updated);
  };

  return (
    <div>
      <h2>Workout List</h2>

      {workouts.length === 0 ? (
        <p>No workouts yet</p>
      ) : (
        workouts.map((w) => (
          <div
            key={w.id}
            style={{
              border: "1px solid cyan",
              margin: "10px",
              padding: "15px",
              boxShadow: "0 0 10px cyan",
              borderRadius: "8px"
            }}
          >
            <p>{w.name} - {w.duration} min</p>
            <p style={{ color: "gray" }}>No workouts yet</p>

            <button onClick={() => handleDelete(w.id)}>
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default WorkoutList;