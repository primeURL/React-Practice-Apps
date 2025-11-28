import React from 'react'
import { useDispatch,useSelector } from 'react-redux'
import { increment,decrement } from '../redux/slices/counterSlice'

const CounterUsingRedux = () => {

  const state = useSelector(state => state.counter)
  const dispatch = useDispatch()
  return (
    <div>
        <button onClick={()=>dispatch(increment(1))}>Increment</button>
            <div> Count : {state.count}</div>
        <button onClick={()=>dispatch(decrement(1))}>Decrement</button>
    </div>
  )
}

export default CounterUsingRedux