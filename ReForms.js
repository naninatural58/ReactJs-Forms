import React, { useState } from 'react'
import {v4 as uuidv4} from 'uuid'
const ReForms = () => {
    const [data,setData]=useState([])
    const [user,setUser]=useState({id:uuidv4(),uName:"",age:"",mobile:"",address:""})
    const [editSate,setEditState]=useState(false)
    const [error,setError]=useState({})

    const handleChange=(e)=>{
        const { name, value } = e.target;
    setUser((prevUser) => ({
      ...prevUser,
      [name]: value,
    }));
    }

    const handleEdit=(val)=>{
        const editEle=data.find((ele)=>ele?.id===val?.id)
        setUser(editEle)
    }

    const handleDele=(val)=>{
        const delEle=data.filter((ele)=>ele?.id!==val?.id)
        setData(delEle)
    }

    const handleSubmit=(e)=>{
        e.preventDefault();
        setData((ele)=>[...ele,user])
        setUser({id:uuidv4(),uName:"",age:"",mobile:"",address:""});
    }

    // const validate=()=>{
    //     let newError={}
    //     if(!user.uName){
    //         newError.uName="Enter User Name"
    //     }else if(user.uName>8){
    //         newError.uName="UserName Must Be 8 Char"
    //     }else if(!/^(?=.*[0-9]{4,})(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{8,}$/.test(user.uName)){
    //          newError.uName="UserName Must be contain 8 char and one symbole 4 numbers"
    //     }

    //     if(!isNaN(user.age)){
    //         newError.uName="Enter User Age"
    //     }else if(user.age>18){
    //         newError.uName="Age Must Be Above 18"
    //     }


    //     setError(newError);
    //     return Object.keys(newError).length === 0;
    // }

    const handleReset=()=>{
        setUser({id:uuidv4(),uName:"",age:"",mobile:"",address:""});
    }
    console.log(data);

  return (
    <div>
        <h4>ReForms</h4>
      <form onSubmit={handleSubmit}>
        <dd>UserName</dd>
        <dl><input type="text" name="uName" value={user.uName} onChange={handleChange}/></dl>
        {error?.uName && <span style={{ color: "red" }}>{error?.uName}</span>}
        <dd>Age</dd>
        <dl><input type="text" name="age" value={user.age} onChange={handleChange}/></dl>
        {error?.age && <span style={{ color: "red" }}>{error?.age}</span>}
        <dd>Mobile</dd>
        <dl><input type="text" name="mobile" value={user.mobile} onChange={handleChange}/></dl>
        <dd>Address</dd>
        <dl><input type="text" name="address" value={user.address} onChange={handleChange}/></dl>
        <button type='submit'>Submit</button>
        <button type="reset" onClick={handleReset}>Reset</button>
      </form>

      {
        data?.length>0?(
            <table>
        <thead>
            <tr>
                <th>Name</th>
                <th>Age</th>
                <th>Mobile</th>
                <th>Address</th>
                <th>Actions</th>
            </tr>
        </thead>
        <tbody>
            {
                data.map((ele,ind)=>(
                    <tr key={ele.id}>
                        <td>{ele?.uName}</td>
                        <td>{ele?.age}</td>
                        <td>{ele?.mobile}</td>
                        <td>{ele?.address}</td>
                        <td>
                            <button type='button' onClick={()=>handleEdit(ele)}>Edit</button>
                            <button type='button' onClick={()=>handleDele(ele)}>Dele</button>
                        </td>
                    </tr>
                ))
            }
        </tbody>
      </table>
        ):(
            <h4>No users Found Here</h4>
        )
      }
    </div>
  )
}

export default ReForms
