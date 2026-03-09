import React, { useState } from 'react'
import { NotebookPen } from 'lucide-react'

import AllTasks from "./AllTasks";

const TodoList = () => {
  const [handleTask,setHandleTask]=useState("")
  const [allTasks, setAllTasks] = useState([])

  const handleChange=(e)=>{
    setHandleTask(e.target.value)
  }

  const handleClick=(e)=>{
    e.preventDefault()
if (!handleTask.trim()) return;

  const newTask = {
    text: handleTask,
    completed: false
  }

    setAllTasks([...allTasks,newTask])
    setHandleTask("")
  }

  return (
    <div className='bg-white border-20 rounded-4xl border-zinc-800 h-[90vh] w-[95%]'>

      <div className='flex justify-center'>
        <h1 className='font-bold text-3xl flex gap-2 mt-2 uppercase'>
          To Do List {<NotebookPen size={35}/>}
        </h1>
      </div>

      <form>
        <div className='flex gap-0 justify-center'>

          <input
            onChange={handleChange}
            type="text"
            value={handleTask}
            placeholder='Add new task'
            className='text-md p-2 placeholder:text-zinc-400 font-serif bg-zinc-200 w-[50%] mt-5 ml-6 border-none border-zinc-300 rounded-3xl'
          />

          <button
            onClick={handleClick}
            className='flex items-center mt-5 hover:bg-yellow-400  hover:scale-110 cursor-pointer transition-transform duration-300 bg-red-500 text-white rounded-2xl font-bold h-10 p-4'
          >
            Add
          </button>

        </div>
      </form>

      <AllTasks allTasks={allTasks} setAllTasks={setAllTasks}/>

    </div>
  )
}

export default TodoList