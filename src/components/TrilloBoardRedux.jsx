import React, { useState, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  addTask,
  editTask,
  changeMode,
  deleteTask,
} from "../redux/slices/trilloBoardSlice";

const TrilloBoardRedux = () => {
  return (
    <div>
      <Form />
      <TaskList />
    </div>
  );
};

export default TrilloBoardRedux;

const Form = () => {
  const { data, mode, oldTask } = useSelector((state) => state.trilloBoard);
  
  const [state,setState] = useState()
  const dispatch = useDispatch();
  const task = useRef("");
  const category = useRef("");

  if (oldTask?.title) {
    task.current.value = oldTask.title;
    category.current.value = oldTask.category;
  }
  const handleSubmit = (e) => {
    e.preventDefault();
    const newTask = {
      id: new Date().getTime(),
      title: task.current.value,
      category: category.current.value,
    };
    if (mode === "add") {
      dispatch(addTask(newTask));
    } else {
      dispatch(editTask(newTask));
    }
    task.current.value = null;
    category.current.value = null;
    setState('render')
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input ref={task} type="text" placeholder="Add Task" />
        <select ref={category}>
          <option selected={true}>Select Value</option>
          <option value="inProgress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
        <button type="submit">{mode === "edit" ? "Edit" : "Add"} Task</button>
      </form>
    </>
  );
};

const TaskList = () => {
  const { data: tasks } = useSelector((state) => state.trilloBoard);
  const dispatch = useDispatch();
  return (
    <div style={{ display: "flex", gap: "40px", margin: "20px" }}>
      {Object.keys(tasks).map((key, index) => {
        return (
          <>
            <div
              key={index}
              style={{
                border: "2px solid gray",
                width: "240px",
                padding: "10px",
              }}
            >
              <h3>{key}</h3>
              {tasks[key].map((task) => {
                return (
                  <div key={task.id}>
                    <span>{task.title}</span>
                    <button
                      onClick={() =>
                        dispatch(changeMode({ task, mode: "edit" }))
                      }
                    >
                      Edit
                    </button>
                    <button onClick={() => dispatch(deleteTask(task))}>
                      Delete
                    </button>
                  </div>
                );
              })}
            </div>
          </>
        );
      })}
    </div>
  );
};

const editTaskFromDataSet = (newTask) => {
  const oldCategory = editingTask.category;
  const newCategory = newTask.category;

  const tempArray = tasks[oldCategory].filter(
    (item) => item.id !== editingTask.id
  );
  if (oldCategory === newCategory) {
    tempArray.push(newTask);
    setTasks((prevTask) => ({
      ...prevTask,
      [oldCategory]: tempArray,
    }));
  } else {
    setTasks((prevTask) => ({
      ...prevTask,
      [oldCategory]: tempArray,
      [newCategory]: [...tasks[newCategory], newTask],
    }));
  }
};
