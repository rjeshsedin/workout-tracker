import { useState,useEffect } from "react";
import Weight from "./Weight";
import Reps from "./Reps";
import { FiTrash2 } from "react-icons/fi";
import { FiEdit } from "react-icons/fi";
import dumbbell from "../assets/dumbbell.png";

export default function WorkoutCard() {
  const [workout, setWorkout] = useState(()=>{
    const saved=localStorage.getItem("workout");
    return saved ? JSON.parse(saved) : [];
  });
  const [input, setInput] = useState("");

  useEffect(() => {
    localStorage.setItem("workout", JSON.stringify(workout));
  }, [workout]);

  function addWorkout() {
    if (input.trim() === "") {
      return;
    }
    const newWorkout = {
      id: crypto.randomUUID(),
      name: input,
      weight:0,
      reps:0
    };
    setWorkout([...workout, newWorkout]);
    setInput("");
  }

  function deleteWorkout(id) {
    setWorkout((workout) => workout.filter((item) => item.id !== id));
  }

  function incrementWeight(id){
    setWorkout((prev)=>prev.map((item)=>item.id===id?{...item,weight:parseFloat(item.weight)+0.25}:item));
  }
   
  function decrementWeight(id){
    setWorkout((prev)=>prev.map((item)=>item.id===id?{...item,weight:parseFloat(item.weight)-0.25}:item));
  }

  function incrementReps(id){
    setWorkout((prev)=>prev.map((item)=>item.id===id?{...item,reps:parseInt(item.reps)+1}:item));
  }

  function decrementReps(id){
    setWorkout((prev)=>prev.map((item)=>item.id===id?{...item,reps:parseInt(item.reps)-1}:item));
  }

  function updateWeight(id,value){
    setWorkout((prev)=>prev.map((item)=>item.id===id?{...item,weight:Number(value)||0}:item));
  }

  function updateReps(id,value){
    setWorkout((prev)=>prev.map((item)=>item.id===id?{...item,reps:Number(value)||0}:item));
  }

  function editWorkout(id,newName){
    setWorkout((prev)=>prev.map((item)=>item.id===id?{...item,name:newName}:item));
  }

  return (
    <div className="workout-card">
      <img src={dumbbell} alt="Workout" className="dumbbell-img" />
      <h1 style={{ marginTop: 0 }}>--- Workout Tracker ---</h1>
      <div className="workout-list">
        <div className="input">
          <input
            type="text"
            placeholder="Enter Workout"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button onClick={() => addWorkout()}>+ Add Workout</button>
        </div>
        {workout.length>0 && (
        <div className="workout-box">
          {workout.map((item) => (
            <div key={item.id} className="workout-item">
              <div className="workout-header">
                <h2 className="workout-name">{item.name}</h2>
                <button className="edit-button" onClick={() => {
                  const newName=prompt("Enter new workout name",item.name);
                  if (newName !== null) {
                    editWorkout(item.id, newName);
                  }
                }}>
                  <FiEdit /> Edit
                </button>
              </div>
              <Weight weight={item.weight} onChange={(value) => updateWeight(item.id, value)} increment={()=>incrementWeight(item.id)} decrement={()=>decrementWeight(item.id)} />
              <Reps reps={item.reps} onChange={(value) => updateReps(item.id, value)} increment={()=>incrementReps(item.id)} decrement={()=>decrementReps(item.id)} />
              <button className="delete-button"onClick={() => deleteWorkout(item.id)}><FiTrash2/>Delete</button>
            </div>
          ))}
        </div>)}
      </div>
    </div>
  );
}
