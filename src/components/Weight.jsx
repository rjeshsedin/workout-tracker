import React, { useState } from "react";

export default function Weight(weight, increment, decrement){
    
    return(
        <div className="weight-box">
            <div className="weight-item">
                <input type="text" placeholder="Enter Weight" value={input} onChange={(e)=>setInput(e.target.value)} name="weight"/>
                <button onClick={addWeight}>+ Add Weight</button>
            </div>
            {weight && (
                <>
                <div className="weight">
                    <p>Weight:</p>
                    <div className="weight-controls">
                        <button onClick={()=>decrement()}>-</button>
                        <p>{weight}</p>
                        <button onClick={()=>increment()}>+</button>
                    </div>
                </div>
                </>
                )}
        </div>
    )
}