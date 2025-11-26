import { configureStore } from "@reduxjs/toolkit";

import customerReducer from "./slices/customerSlice";

export const store = configureStore({
    devTools: true,
    reducer:{
        customers:customerReducer
    }
})

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;