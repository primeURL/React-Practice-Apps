import { createContext } from "react";



export const CounterContext = createContext();


export const CounterProvider = function({children}){

    const [count,setCount] = 0;

    return (
        <CounterContext.Provider value={{count : 0,setCount}}>
            {children}
        </CounterContext.Provider>
    )
}