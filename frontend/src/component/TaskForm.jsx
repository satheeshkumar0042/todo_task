import React, { useState } from 'react'
import API from '../api'

const TaskForm = ({categories,refreshTasks}) => {
    const [title,setTitle]=useState("")
    const[category,setCategory]=useState("")

    const addTask=async()=>{
        if(!title || !category){
            return alert("Fill All Fields")
        }

        await API.post('/tasks',{
            title,
            category_id:category
        })
        setTitle("")
        refreshTasks()
    }

  return (
    <>
        <div className='card'>
            <input type='text' value={title} placeholder='Enter Task' onChange={(e)=>setTitle(e.target.value)} ></input>
            
            <select onChange={(e)=>setCategory(e.target.value)}>
                <option>select Category</option>
                {
                    categories.map(cat =>(
                        <option key={cat._id} value={cat._id}>{cat.name}</option>
                    ))
                }
            </select>
            <button onClick={addTask} style={{background:'black',color:'white'}}>
                Add Task
            </button>
        </div>
    
    </>
  )
}

export default TaskForm