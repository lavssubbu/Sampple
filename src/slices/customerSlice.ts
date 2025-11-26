import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type Customer={
     custname:string
}
const initialState:Customer[]= []

export const customerSlice = createSlice({
    name:'customer',
    initialState:initialState,
    reducers:{
        addCustomer(state,action:PayloadAction<Customer>){
            state.push(action.payload)
        },
        deleteCustomer(state, action:PayloadAction<number>) {
            const deleteIndex = action.payload;
           // return state.filter((_,index) => index !== deleteIndex )
            state.splice(deleteIndex,1)
        }
    }
})
//action tells what happens
//reducer triggers the actions to perform
export const {addCustomer,deleteCustomer} = customerSlice.actions;

export default customerSlice.reducer