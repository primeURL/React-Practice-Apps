import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
    name : 'Counter',
    initialState : {count : 0},
    reducers : {
        increment(state,action){
            state.count += action.payload
        },
        decrement(state,action){
            if(state.count <= 0){
                return
            }
            state.count -= action.payload
        }
    }
})

export const {increment,decrement} = counterSlice.actions

export default counterSlice.reducer