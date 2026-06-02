import { useState } from "react";

export default function Reps(){
    const [reps,setReps]=useState("");
    const [input,setInput]=useState("");
    function addReps(){
        if(input.trim()===""){
            return;
        }   
        setReps(input);
        setInput("");
    }
    function increment(){
        setReps((prev)=>parseInt(prev)+1);
    }
    function decrement(){
        setReps((prev)=>parseInt(prev)-1);
    }
    return(
        <div className="reps-box">
            <div className="reps-item">
            <input type="text" placeholder="Enter Reps" value={input} onChange={(e)=>setInput(e.target.value)}/>
            <button onClick={addReps}>+ Add Reps</button>
            </div>
            {reps && (
                <>
                <div className="reps">
                    <p>Reps:</p>
                    <div className="reps-controls">
                        <button onClick={()=>decrement()}>-</button>
                        <p> {reps}</p>
                        <button onClick={()=>increment()}>+</button>
                    </div>
                </div>
                </>
            )}
        </div>
    )
}