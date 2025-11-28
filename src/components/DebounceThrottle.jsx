import React, { useCallback, useEffect, useMemo, useState } from "react";



async function fetchProducts(){

}
const useDebounceHook = (input, delay = 1000) => {
  console.log('i',input)
  const [debounceInput, setDebounceInput] = useState("");

  useEffect(() => {
    let timer = setTimeout(() => {

      setDebounceInput(input);
    }, delay);

    return () => {
      console.log('I am clear')
      clearTimeout(timer);
    }
  }, [input]);

  return debounceInput;
};

const useThrottleHook1_Complex = (input,delay = 1000) => {
    const [throttleInput,setThrottleInput] = useState('')
    const [shouldWait,setShouldWait] = useState(false)
    const [waitingArgs,setWaitingArgs] = useState(null)
    useEffect(()=>{
        if(shouldWait){
            setWaitingArgs(input)
            return
        }
        setThrottleInput(input)
        setShouldWait(true)
        setTimeout(()=>{
            if(waitingArgs === null){
                setShouldWait(false)
            }else{
                setThrottleInput(waitingArgs)
                setWaitingArgs(null)
               setShouldWait(false)
            }
        },delay)
    },[input])


    return throttleInput
}
const useThrottleHook2_Simple = (input,delay = 1000) => {
  const [throttleInput,setThrottleInput] = useState('')
  const [shouldCall,setShouldCall] = useState(false)

  useEffect(()=>{
      if(shouldCall) return

      setThrottleInput(input)
      setShouldCall(true)

      setTimeout(()=>{
        setShouldCall(false)
      },delay)

  },[input])


  return throttleInput
}

const DebounceThrottle = () => {
  const [input, setInput] = useState("");
  const debounceInput = useDebounceHook(input)
  const throttleInput = useThrottleHook2_Simple(input)

  useEffect(()=>{
    async function fetchProducts(){
        const resp = await fetch(`http://openlibrary.org/search.json?q=${debounceInput}`)
        const data = await resp.json()
        console.log('d',data)
    }
    fetchProducts()
  },[debounceInput])



  return (
    <div>
      <input value={input} onChange={(e) => setInput(e.target.value)} />
      <div>Deafult : {input}</div>
      <div>Debounce : {debounceInput}</div>
      <div>Throttle : {throttleInput}</div>
    </div>
  );
};

export default DebounceThrottle;
