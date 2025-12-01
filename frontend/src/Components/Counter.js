import React, { useState }from 'react'

const Counter = () => {
    const [data,setData]=useState(0);
    const handleIncrement=()=>{
        setData(data+1);
    }
    const handleDecrement=()=>{
        setData(data-1);
    }
    consol.log(data)
  return (
    <div>
        <h1>parru_daa:{data}</h1>
        <button onClick={handleIncrement}>Ammaku daa</button><br></br>
        <button onClick={handleDecrement}>Press daa</button>      
    </div>
  )
}

export default Counter
