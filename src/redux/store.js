import { configureStore } from "@reduxjs/toolkit";
import studentsReducer from "./studentsSlice";
import formReducer from "./formSlice";
import filtersReducer from "./filtersSlice";

export const store = configureStore({
    reducer: {
        students: studentsReducer,
        form: formReducer,
        filters: filtersReducer,
    },
});
