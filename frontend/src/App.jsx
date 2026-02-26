import React, { useEffect, useState } from 'react'
import TaskForm from './component/TaskForm'
import CategoryFilter from './component/CategoryFilter'
import TaskList from './component/TaskList'
import API from './api'
import './App.css'

const App = () => {

  const[tasks,setTasks]=useState([])
  const[categories,setCategories]=useState([])
  const[selectedCategory,setSelectedCategory]=useState("")

  const loadCategories = async()=>{
    const res = await API.get('/categories')
    setCategories(res.data)
  }
 
  const loadTasks = async(category="")=>{
    const res =await API.get(`/tasks?category=${category}`)
    setTasks(res.data)
  }


    useEffect(()=>{
      loadCategories()
      loadTasks()
    },[])


  return (
  <>
  <div className='container'>
   
   <h1>Multi User Todo App</h1>
    <TaskForm
      categories={categories}
      refreshTasks={loadTasks}
    >
    </TaskForm>
    
    <CategoryFilter
      categories={categories}
      onFilter={(id)=>{
        setSelectedCategory(id)
        loadTasks(id)
      }}

    ></CategoryFilter>
    
    <TaskList 
    tasks={tasks}
    refreshTasks={()=>loadTasks(selectedCategory)}
    ></TaskList>
  
  </div>

  </>
  )
}

export default App