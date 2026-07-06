import React from 'react'
import { useState } from 'react'

const FormComp = () => {
    const [data,setData]=useState({userName:'',age:'',address:''})
    const [list,setList]=useState([])
    const [errors,setErrors]=useState({})
    const handleChange=(e)=>{
       const {name,value}=e.target
       setData((prev)=>({
        ...prev,
        // name:value,
        [name]:value,
       }))
    }
    const handleSubmit=(e)=>{
        e.preventDefault();
        if(validate()){
        //setList([...list,data])
        setList((prev)=>[...prev,data])
        console.log(data);
        console.log("Before List",list);
        setData({userName:'',age:'',address:''})
        setErrors({})
        }
    }
    console.log("Aftre List",list);

   const validate=()=>{
    const newError={}
    const userNamePattern = /^[a-zA-Z]{4,8}[!@#$%^&*()_+]{1}\d{2,3}$/;
    if(!data.userName){
        newError.userName="UserName required"
    }else if(data.userName==='10'){
        newError.userName="UserName can't Be 10"
    }else if(!userNamePattern.test(data?.userName)){
        newError.userName="User name must be 4-8 characters, include 1 symbol, and 2-3 numbers."
    }
    if (!data.age) {
        newError.age = 'Age is required.';
      } else if (isNaN(data.age) || data.age <= 0) {
        newError.age = 'Age must be a positive number.';
      }
      if (!data.address) {
        newError.address = 'Address is required.';
      }

    setErrors(newError)
    return Object.keys(newError).length===0
}
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <dt>UserForm</dt>
        <dd><input type="text" name="userName" value={data.userName} onChange={handleChange}/></dd>
        {errors.userName&&<p>{errors.userName}</p>}
        <dt>Age</dt>
        <dd><input type="text" name="age" value={data.age} onChange={handleChange}/></dd>
        {errors.age&&<p>{errors.age}</p>}
        <dt>Address</dt>
        <dd><input type="text" name="address" value={data.address} onChange={handleChange}/></dd>
        {errors.address&&<p>{errors.address}</p>}
        <button type="submit">Submit</button>
      </form>
    </div>
  )
}

export default FormComp
