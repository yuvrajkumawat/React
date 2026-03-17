import React, { useState } from 'react'


export default function Count() {
    let[count , setCount] = useState(0);
    const inc = () => {
        setCount(count= count+1);
    };
    const dec = () => {
      setCount(count= count-1);
    }
    const reset = () => { 
    setCount(count=0);
    }
    
  return (
    <div>
      <h1>The Count is {count}</h1>
      <button onClick={inc}>Increment Count</button>
       <button onClick={dec}>Decrement Count</button>
       <button onClick={reset}>Reset</button>
    </div>
  )
}
 