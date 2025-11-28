import { configureStore } from "@reduxjs/toolkit";

import counterReducer from './slices/counterSlice'
import todoReducer from './slices/todoSlice'
import trilloBoardReducer from './slices/trilloBoardSlice'

export const store = configureStore({
    reducer : {
        counter : counterReducer,
        todo : todoReducer,
        trilloBoard : trilloBoardReducer
    }
})