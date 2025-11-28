import React, { useState,useEffect } from 'react'

const fruitArray = [
    'Banana','Apple','Kiwi','Dragon',
    'Draon Fruit', 'Nibbu', 'Chiku',
    'Goava', 'American'
]


const useDebounceInput = (input, delay = 1000) => {

    const [debounceInput,setDebounceInput] = useState("")
    const [loading,setLoading] = useState(false)
    useEffect(()=>{

        setLoading(true)
        const timer = setTimeout(()=>{
            setLoading(false)
            setDebounceInput(input)
        },delay)

        return () => clearInterval(timer)
    },[input])

    return {debounceInput,loading}
}

const SimpleSearch = () => {

  const [fruits,setFruits] = useState(fruitArray)  
  const [input,setInput] = useState("")
  const [error,setError] = useState("")
  const {debounceInput,loading} = useDebounceInput(input,800)

  useEffect(()=>{
    if(!input){
        setFruits(fruitArray)
        setError("")
        return
    }
    const filteredFruits = fruitArray.filter((fruit) => fruit.toLowerCase().includes(input.toLowerCase()))
    setFruits(filteredFruits)
    if(input && filteredFruits.length === 0){
        setError('NO Result Found')
    }else{
        setError("")
    }
  

  },[debounceInput])
//  (fruits.map(fruit => <p key={fruit}>{fruit}</p>))
  return (
    <>
        <div>SimpleSearch</div>
        <input type='text' value={input} onChange={(e)=> setInput(e.target.value)}/>
        {
            loading ? (<p>Loading...</p>) :  error ? <p>{error}</p> : (fruits.map(fruit => <p key={fruit}>{fruit}</p>))
        }
    </>
  
  )
}
export default SimpleSearch