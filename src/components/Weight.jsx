import React, { useState } from "react";

export default function Weight({weight,onChange, increment, decrement}){
    
    return(
        <div className="weight-box">
                <>
                <div className="weight">
                    <div className="weight-header">
                        <p>Weight:</p>
                        <input type="text" placeholder="Enter Weight" value={weight} onChange={(e)=>onChange(e.target.value)} name="weight"/>
                    </div>
                    <div className="weight-controls">
                        <button onClick={()=>decrement()}>-</button>
                        <p>{weight} Kgs</p>
                        <button onClick={()=>increment()}>+</button>
                    </div>
                </div>
                </>
        </div>
    )
}