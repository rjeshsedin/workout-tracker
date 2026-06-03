import { useState } from "react";

export default function Reps({reps,onChange,increment,decrement}){
    
    return(
        <div className="reps-box">
                <>
                <div className="reps">
                    <div className="reps-header">
                        <p>Reps:</p>
                        <input type="text" placeholder="Enter Reps" value={reps} onChange={(e)=>onChange(e.target.value)} name="reps"/>
                    </div>
                    <div className="reps-controls">
                        <button onClick={()=>decrement()}>-</button>
                        <p>{reps} Reps</p>
                        <button onClick={()=>increment()}>+</button>
                    </div>
                </div>
                </>
        </div>
    )
}