import React,{useState,useRef} from 'react'

const Timer = () => {
  
  const [hour,setHour] = useState(0)
  const [minute,setMinute] = useState(0)
  const [second,setSecond] = useState(0)

  const [click,setClick] = useState(0)

  const timerId = useRef()
  const secondRef = useRef(0)

  let seconds = 0;
  function startWatch(){
    
    timerId.current = setInterval(()=>{
      console.log(secondRef.current)
        if(secondRef.current == 59){
          setMinute(prevValue=> prevValue + 1)
          setSecond(0);
          secondRef.current = 0
        }else{
          setSecond(prevValue=> prevValue + 1)
          setSecond(second + 1)
          secondRef.current++
        }
   
    },1000)
  }
  function stopWatch(){
    clearInterval(timerId.current)
    setClick(prevValue => prevValue + 1)
  }
  function resetWatch(){
    clearInterval(timerId.current)
    setSecond(0)
    setMinute(0)
    secondRef.current = 0
  }
  return (
    <div>
         <div>{hour} : {minute} : {second < 10 ? `0${second}`  : second}</div>
      <button onClick={startWatch}>Start</button>
      <button onClick={stopWatch}>Stop</button>
      <button onClick={resetWatch}>Reset</button>
    </div>
  )
}

export default Timer