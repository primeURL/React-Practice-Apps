import React, { useState ,useRef} from "react";

const data1 = {
  todo: [
    {
      id: 1,
      title: "Todo 1",
      category: "todo",
    },
  ],
  inprogress: [
    {
      id: 2,
      title: "Inprogress 1",
      category: "inprogress",
    },
  ],
  completed: [
    {
      id: 3,
      title: "Completed 1",
      category: "completed",
    },
  ],
};

const TrilloBoard = () => {
  const [data, setData] = useState(data1);
  const [editData,setEditData] = useState({id :'',title:'',category : ''})
  const categories = Object.keys(data)
  const id = useRef()
  const title = useRef()
  const category = useRef()
  function addNewTaskHanlder(newTask){
    const tempTaskList = [...data[newTask.category]]
    tempTaskList.push(newTask)
    console.log(tempTaskList)
    const newData = {...data}
    newData[newTask.category] = tempTaskList
    setData(newData)
  }
  function editTask(id,title,category){
    setEditData({id,title,category})
  }
  return (
    <div>
      <FormComponent addNewTaskHanlder={addNewTaskHanlder} editData={editData} />

      <div style={{margin:'100px', display:'flex', gap:'50px'}}>
        {categories.map((category,index) => {
          return (<TaskList key={index} name={category}>
                {data[category].map((item)=>{
                    return <TaskCard key={item.id} task={item} editTask={editTask}/>
                })}
          </TaskList>
          )
        })}
      </div>
    </div>
  );
};

export default TrilloBoard;

const FormComponent = ({addNewTaskHanlder,editData}) => {
  const options = [
    {label : 'Todo', value : 'todo'},
    {label : 'In Progress', value : 'inprogress'},
    {label : 'Completed', value : 'completed'}
  ]
  const inputRef = useRef()
  const optionRef = useRef()
  if(editData.title && editData.category){
    inputRef.current.value = editData.title
    optionRef.current.value = editData.category
  }

  function handleSubmit(e){
        e.preventDefault()
        const newTask = {
            id : new Date().getTime(),
            title : inputRef.current.value,
            category : optionRef.current.value
        }
        addNewTaskHanlder(newTask)
  }
  return <div  style={{margin:'100px'}}>
        <form onSubmit={handleSubmit}>
            <input ref={inputRef} type='text' placeholder="Add Task"/>
            <select ref={optionRef}>
                {options.map((option)=>{
                    return <option key={option.label} value={option.value}>{option.label}</option>
                })}
            </select>
            <button type="submit">Add</button>
        </form>
  </div>;
};

const TaskList = ({ name ,children}) => {
  return (
    <div style={{ minWidth:'140px',border:'2px solid gray',borderRadius :'5px',padding:'12px',
        display:'flex', flexDirection :'column',gap : '15px'
    }}>
        <div id="task-list-header">
            {name.toUpperCase()}
        </div>
        {children}

        <div>
            <button>Add Cards</button>
        </div>
    </div>
    )
};

const TaskCard = ({task,editTask}) => {
  function handleEdit(id,title,category){
    editTask(id,title,category)
  }
  return (
  <div >
        <span style={{border:'1px solid gray', padding:'2px'}}> {task.title}</span>
        <button onClick={()=> handleEdit(task.id,task.title,task.category)}>Edit</button>
  </div>)
};
