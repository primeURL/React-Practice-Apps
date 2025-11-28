import { useEffect, useRef, useState } from 'react'
import {BrowserRouter as Router,Routes,Route, Navigate} from 'react-router-dom'


import './App.css'
import Timer from './components/Timer.jsx'
import FormValidation from './components/FormValidation.jsx'
import CounterUsingRedux from './components/CounterUsingRedux.jsx'
import TrilloBoard from './components/TrilloBoard.jsx'
import TrilloBoard_2 from './components/TrilloBoard_2.jsx'

// import SimpleComponent from './components/SimpleComponent.jsx'
import TrilloBoardRedux from './components/TrilloBoardRedux.jsx'
import ShoppingCart from './components/ShoppingCart.jsx'
import DebounceThrottle from './components/DebounceThrottle.jsx'
import {fetchTodos} from './redux/slices/todoSlice.jsx'
import { useDispatch } from 'react-redux'
import Accordian from './components/Accordian.jsx'
import Todo from './components/Todo.jsx'
// import EnhancedComponent from './components/SimpleComponent.jsx'
import HOC from './components/HOC.jsx'
import Signup from './LoginLogout/Signup.jsx'
import Login from './LoginLogout/Login.jsx'
import Welcome from './LoginLogout/Welcome.jsx'
import SimpleSearch from './SearchFilter/SimpleSearch.jsx'
import InputValidator from './SearchFilter/InputValidator.jsx'
import SimpleComponent from './HOCs/SimpleComponent.jsx'

// const EnhancedComponent = HOC(SimpleComponent)

function App() {
  // const dis = useDispatch()
  // useEffect(()=>{
  //   dis(fetchTodos())
  // },[])
  
  return (
    <>
    {/* <Router>
      <Routes>
        <Route path='/' element={<Signup/>}/>
        <Route path='/signup' element={<Signup/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/welcome' element={<Welcome/>}/>
      </Routes>
    </Router> */}

    {/* <SimpleSearch/> */}

    {/* <InputValidator/> */}

      <SimpleComponent name="utkarsh"/>


      {/* <Timer/> */}
      {/* <FormValidation/> */}
      {/* <CounterUsingRedux/> */}
      {/* <TrilloBoard_2/> */}
      {/* <TrilloBoardRedux/> */}
      {/* <EnhancedComponent name="utkarsh"/> */}
      {/* <SimpleComponent/> */}
      {/* <ShoppingCart/> */}
       {/* <DebounceThrottle/> */}
        {/* <Accordian/> */}
        {/* <Todo/> */}

      
    </>
  )
}

export default App




/*

Conclusion
1. Single Re-render: Regardless of how many different setState functions you call within the same event handler, 
                     React will batch them and cause a single re-render.

2. Batched State Updates: React's batching mechanism optimizes performance by reducing the number of 
                          re-renders within synchronous events.

    This behavior helps maintain performance and ensures that the UI updates efficiently without 
    unnecessary re-renders.

*/