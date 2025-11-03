import React, { useState } from 'react'

const Form = ({handle}) => {
  const [data,setdata]=useState("");


  return (
    <div>
        
        <h1>Weather app</h1>
<div className='d-flex gap-3 mt-4 mb-4'>
<input type="text" onChange={(e)=>setdata(e.target.value)} className="form-control" placeholder='enter location....'/>
<button className='btn btn-success text-white bg-black' onClick={()=>handle(data)}>search</button>
</div>













    </div>
  )
}

export default Form