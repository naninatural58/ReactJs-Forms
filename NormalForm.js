import React, { useEffect, useState } from 'react'
import {v4 as uuidv4} from 'uuid'
const NormalForm = () => {
    const [data,setData]=useState([])
    const [edit,setEdit]=useState(null)
    const [user,setUser]=useState({
        id:edit?.id||uuidv4(),
        fName:edit?.fName||'',
        sName:edit?.sName||'',
        age:edit?.age||'',
        email:edit?.email||''
    })
    
    const [editSate,setEditState]=useState(false)

    useEffect(()=>{
        console.log(user)
    },[])
    
    const handleDelete=(id)=>{
        const deleteItem=data?.filter((ele,ind)=>ele?.id!==id)
        setData(deleteItem)
    }
    
    const handleEdit=(id)=>{
        const editItem=data?.find((ele,ind)=>ele?.id===id)
        setEdit(editItem)
        setEditState(true)
        console.log("Editi Object",editItem);
    }

    const handleChange=(e)=>{
        const {name,value}=e.target;
        setUser((prev)=>({
            ...prev,
            [name]:value
        }))
    }
    const handleSubmit=(e)=>{
        e.preventDefault();
        let index=data?.findIndex((ele,ind)=>ele?.id===edit?.id)
        if(index!==-1){
            data.splice(index,1,edit)
            setEditState(false)
            setEdit(null)
        }else{
        setUser(user)
        setData([...data,user])
        }
        setUser({id:uuidv4(),fName:'',sName:'',age:'',email:''})
    }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <h4>UserForm</h4>
        <dt>FirstName</dt>
        <dd><input type='text' value={user.fName} onChange={handleChange} name='fName' placeholder='First Name'/></dd>
        <dt>SecondName</dt>
        <dd><input type='text' value={user.sName} onChange={handleChange} name='sName' placeholder='Second Name'/></dd>
        <dt>Age</dt>
        <dd><input type='text' value={user.age} onChange={handleChange} name='age' placeholder='Age'/></dd>
        <dt>Email</dt>
        <dd><input type='email' value={user.email} onChange={handleChange} name='email' placeholder='Email'/></dd>
        <button type='submit'>Submit</button>
        <button type='button'>Reset</button>
      </form>
      {
        data.length>0?(
            <table>
                <thead>
                    <tr>
                        <th>FirstName</th>
                        <th>SecondName</th>
                        <th>Age</th>
                        <th>Email</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        data?.map((ele,ind)=>(
                            <tr key={ind}>
                                <td>{ele?.fName}</td>
                                <td>{ele?.sName}</td>
                                <td>{ele?.age}</td>
                                <td>{ele?.email}</td>
                                <td>
                                    <button type='button' onClick={()=>{handleEdit(ele?.id)}}>Edit</button>
                                    <button type='button' onClick={()=>{handleDelete(ele?.id)}}>Dele</button>
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        ):(
            <h5>No Data Found Here</h5>
        )
      }
    </div>
  )
}

export default NormalForm
