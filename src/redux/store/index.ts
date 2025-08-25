import { configureStore } from "@reduxjs/toolkit";
import { authReducer, courseReducer } from "../slices";
const store = configureStore({reducer: {
    courses: courseReducer,
    auth: authReducer

}
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch;
export default store 