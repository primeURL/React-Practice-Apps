import React, { useState,useRef } from 'react'


const dataSet = {
    "inProgress" : [
        {
            id : 1,
            title : 'Task 1',
            category : 'inProgress'
        },
        {
            id : 2,
            title : 'Task 2',
            category : 'inProgress'
        }
    ],
    "completed" : [
        {
            id : 3,
            title : 'Task 3',
             category : 'completed'
        }
    ]
}

const TrilloBoard_2 = () => {
  
   const [tasks,setTasks] = useState(dataSet)
   const [editingTask,setEditingTask] = useState()

   const addTaskToDataSet = (newTask)=>{
        const category = newTask.category
        setTasks({
            ...tasks,
            [category] : [...tasks[category], newTask]
        })
   }
   const editTaskFromDataSet = (newTask)=>{
        const oldCategory = editingTask.category
        const newCategory = newTask.category

        const tempArray = tasks[oldCategory].filter(item => item.id !== editingTask.id)
        if(oldCategory === newCategory){
            tempArray.push(newTask)
            setTasks({
                ...tasks,
                [oldCategory] : tempArray
            })
            // setTasks(prevTask=>({
            //     ...prevTask,
            //     [oldCategory] : tempArray
            // }))
        }else{
            setTasks({
                ...tasks,
                [oldCategory] : tempArray,
                [newCategory] : [...tasks[newCategory], newTask]
            })
            // setTasks(prevTask=>({
            //     ...prevTask,
            //     [oldCategory] : tempArray,
            //     [newCategory] :  [...tasks[newCategory], newTask]
            // }))
        }
   }
  return (
    <div>
        <div>
            <Form addTaskToDataSet={addTaskToDataSet} editTaskFromDataSet={editTaskFromDataSet} editingTask={editingTask}/>
        </div>
        <div>
            <TaskList tasks={tasks} setEditingTask={setEditingTask}/>
        </div>
    </div>
  )
}

export default TrilloBoard_2

const Form = ({addTaskToDataSet,editTaskFromDataSet,editingTask, mode = 'add'})=>{
    const task= useRef('')
    const category= useRef('')

    if(editingTask?.title){
       task.current.value = editingTask.title
       category.current.value = editingTask.category
       mode = 'edit'
    }
    const handleSubmit = (e)=>{
        e.preventDefault()
        const newTask = {
            id : new Date().getTime(),
            title : task.current.value,
            category : category.current.value
        }
        if(mode === 'add'){
            addTaskToDataSet(newTask)
        }else{  
            console.log(mode)
            editTaskFromDataSet(newTask)
       
        }
        task.current.value = null
        category.current.value = null
    }
    
    return (
        <>
            <form onSubmit={handleSubmit}>
                <input ref={task} type='text' placeholder='Add Task'/>
                <select ref={category}>
                    <option selected={true}>Select Value</option>
                    <option value="inProgress">In Progress</option>
                    <option value="completed">Completed</option>
                </select>
                <button type='submit'>Add Task</button>
            </form>
        </>
    )
}

const TaskList = ({tasks,setEditingTask}) => {

    return(
        <div style={{display:'flex',gap:'40px',margin:'20px'}}>
            {Object.keys(tasks).map((key,index)=>{
                return (
                    <>
                    <div key={index} style={{border:'2px solid gray', width:'240px', padding:'10px'}}>
                        <h3>{key}</h3>
                        {tasks[key].map((task)=>{
                            return (
                                <div key={task.id}>
                                   <span>{task.title}</span>
                                   <button onClick={()=> setEditingTask(task)}>Edit</button>
                                   <button>Delete</button>
                                </div>
                            )
                        })}
                    </div>
                    </>
                   
                )
            })}
        </div>
    )
}