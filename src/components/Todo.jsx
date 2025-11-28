import React, { useReducer } from 'react'


function todoReducer(state, action) {
    switch(action.type) {
        case 'submit':
            const newTodo = {
                id: Date.now(),
                text: action.text
            };
            return [...state, newTodo];
        case 'delete':
            return state.filter(todo => todo.id !== action.id);
        default:
            return state;
    }
}
const initialTodoState = [];
const Todo = () => {

  const [text, setText] = React.useState('');
  const [todos, dispatch] = useReducer(todoReducer, initialTodoState);

  return (
    <div>
        <h1>TODO APP</h1>
        <input type="text" placeholder='Add todo here...' value={text} onChange={(e)=>setText(e.target.value)}/>
        <button onClick={() => dispatch({type : 'submit',text})}>Add Todo</button>

        {todos.length > 0 && todos.map((todo)=>(
            <div key={todo.id}>
                <span>{todo.text}</span>
                <button onClick={() => dispatch({type : 'delete', id : todo.id})}>Delete</button>
            </div>
        ))}
    </div>
  )
}

export default Todo