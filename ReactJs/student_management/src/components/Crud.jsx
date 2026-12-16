import React, { useState } from 'react'

const Crud = () => {

    const [name,setName]=useState("")
    const [student,setStudent]=useState([])
    const [index,setIndex]=useState(null)

    function handleSubmit(e){
        e.preventDefault()
        if(index==null){
            setStudent([...student,name])
            setName("")
        }
        else{
            let updatedData=[...student]
            updatedData[index]=name
            setStudent(updatedData)
            setIndex(null)
            setName("")
        }
    }
    function handleChange(e){
        setName(e.target.value)
    }
    function handleEdit(i){
        setName(student[i])
        setIndex(i)
    }
    function handleDelete(i){    
        let filterData=student.filter((d,index)=>{ return i!=index})
        setStudent(filterData)
    }

  return (
    <>
    <form action="" onSubmit={handleSubmit}>
    <h1>Student Management</h1>
    <label htmlFor="">Student Name</label>
    <input type="text" value={name} onChange={(e)=>{handleChange(e)}} />
    <input type="submit" value={index==null?"add":"update"} className='btn btn-success'/>
    </form>

    <table className='table'>
        <thead>
            <tr>
                <th scope='col'>S.No</th>
                <th scope='col'>Name</th>
                <th scope='col'>Actions</th>
            </tr>
        </thead>
        <tbody>
            {
                student.map((d,i)=>(
                    <tr key={i}>
                        <td>{i+1}</td>
                        <td>{d}</td>
                        <td>
                            <button className='btn btn-success' onClick={()=>{handleEdit(i)}}>Edit</button>
                            <button className='btn btn-danger' onClick={()=>{handleDelete(i)}}>Delete</button>
                        </td>
                    </tr>
                ))
            }
        </tbody>
    </table>
    </> 
  )
}

export default Crud