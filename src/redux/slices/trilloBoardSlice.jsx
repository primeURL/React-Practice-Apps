import { createSlice } from "@reduxjs/toolkit";



const trilloBoardSlice = createSlice({
    name : 'TrilloBoard',
    initialState : {
        mode : 'add',
        oldTask : {},
        data : {
            "inProgress" : [
                {
                    id : 1,
                    title : 'Task 1',
                    category : 'inProgress'
                },
                {
                    id : 2,
                    title : 'Task 2',
                    category : 'inProgress'
                }
            ],
            "completed" : [
                {
                    id : 3,
                    title : 'Task 3',
                     category : 'completed'
                }
            ]
        }
    },
    reducers : {
        addTask(state,{payload}){
            const {category} = payload
            state.data[category].push(payload)
            // state.data = {
            //     ...state.data,
            //     [category]: [...state.data[category], payload]
            // }
            
        },
        editTask(state,{payload}){
            const {category : oldCategory} = state.oldTask
            const {category : newCategory} = payload
            state.data[oldCategory] = state.data[oldCategory].filter((item) => item.id !== state.oldTask.id)
            state.data[newCategory].push(payload)
        },
        changeMode(state,{payload}){
            const {task : oldTask,mode} = payload
            state.mode = mode
            state.oldTask = oldTask
        },
        deleteTask(state,{payload}){
            const {category,id} = payload
            state.data[category] = state.data[category].filter(item=> item.id !== id)
        }
    }
})


export const {addTask,editTask,changeMode,deleteTask} = trilloBoardSlice.actions

export default trilloBoardSlice.reducer