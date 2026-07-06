import React, { useState } from 'react'

const OnChangeComp = () => {
    const [data,setData]=useState({user:''})

    const handleChange=(e)=>{
       setData({...data,user:e.target.value})
    }
    
    const handleSubmit=(e)=>{
        e.preventDefault();
        setData({user:''})
        console.log(data);
    }
    
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <dt>UserName</dt>
        <dd><input type='text' name='user' value={data.user} onChange={handleChange}/></dd>
        <button type='submit'>Submit</button>
      </form>
    </div>
  )
}

export default OnChangeComp
