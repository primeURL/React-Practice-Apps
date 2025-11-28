import React, { useEffect, useState } from 'react'

const HOC = (Component) => {
   
    return (props) => {
        console.log('In HOC: ',props)
        const [text,setText] = useState('From HOC')
        const [data,setData] = useState([])
        useEffect(()=>{
            async function fetchTodos(){
                const response = await fetch('https://jsonplaceholder.typicode.com/todos/')
                const data = await response.json()
                setData(data)
            }
            fetchTodos()
        },[])
        return (
            <div>
                I am HOC
                <Component text ={text} data={data} {...props}/>
            </div>
        )
    }

}

export default HOC