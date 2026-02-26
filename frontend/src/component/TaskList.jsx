import React from 'react'
import API from '../api'

const TaskList = ({tasks,refreshTasks}) => {

    const toggleTask=async(id)=>{
        await API.put(`/tasks/${id}`)
        refreshTasks()
    }

    const deleteTask=async(id)=>{
        await API.delete(`/tasks/${id}`)
        refreshTasks();
    }

  return (
    <>
        <div>
            {
                tasks?.map(task=>(
                    <div key={task.id} className='task'>
                        <span
                        style={{
                            textDecoration:task?.is_completed?'line-through':"none"
                        }}
                        >
                        {task.title}
                        <b>({task.category})</b>
                        </span>

                        <div >
                            <button style={{marginRight:'5px',background:'green',color:"white"}} onClick={()=>toggleTask(task.id)}>
                                finish
                            </button>
                            <button  style={{background:'red',color:"white"}} onClick={()=>deleteTask(task.id)}>
                                delete
                            </button>
                        </div>
                    </div>
                ))
            }
        </div>
    </>
  )
}

export default TaskList