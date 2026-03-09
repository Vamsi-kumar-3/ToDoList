import React from 'react';
import { Trash } from 'lucide-react';

const AllTasks = ({ allTasks, setAllTasks }) => {

  const toggleTask = (index) => {
    const updatedTasks = allTasks.map((task, i) =>
      i === index ? { ...task, completed: !task.completed } : task
    );
    setAllTasks(updatedTasks);
  }

  const deleteTask = (index) => {
    const updatedTasks = allTasks.filter((_, i) => i !== index);
    setAllTasks(updatedTasks);
  }

  // Don't render the container if there are no tasks
  if (allTasks.length === 0) return null;

  return (
    <div className='bg-zinc-300 h-[80%] w-[80%] mt-3 rounded-xl m-auto overflow-y-auto no-scrollbar'>
      {allTasks.map((task, index) => (
        <div 
          className='bg-zinc-500 flex items-center justify-between rounded-xl p-1 m-4 mt-6' 
          key={index}
        >
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => toggleTask(index)}
            className='ml-2 w-4 h-4 cursor-pointer'
          />

          <div className={task.completed ? "line-through text-xl" : "text-xl"}>
            {task.text}
          </div>

          <button className='hover:translate-1 cursor-pointer' onClick={() => deleteTask(index)}>
            <Trash size={25} color='black' fill='black' />
          </button>
        </div>
      ))}
    </div>
  )
}

export default AllTasks;