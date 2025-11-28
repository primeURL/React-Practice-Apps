import { createSlice,createAsyncThunk} from "@reduxjs/toolkit";


const todoSlice = createSlice({
    name : 'Todo',
    initialState : {
        isLoading : false,
        data : [],
        isError : false
    },
    reducers : {},
    extraReducers : (builder) => {
        builder
        .addCase(fetchTodos.pending,(state,action)=>{
            state.isLoading = true
        })
        .addCase(fetchTodos.fulfilled,(state,action)=>{
            state.isLoading = false
            state.data = action.payload
        })
        .addCase(fetchTodos.rejected,(state,action)=>{
            state.isLoading = false
            state.isError = true
        })
    }
})

export const fetchTodos = createAsyncThunk(
    'fetchTodos',
    async () => {
        const response = await fetch('https://jsonplaceholder.typicode.com/todos/')
        return response.json()
    }
)


export default todoSlice.reducer