import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    editingId: null,
    name: "",
    house: "Gryffondor",
    year: "1",
    errors: {}
};

const FormSlice = createSlice({
    name: "form",
    initialState,
    reducers: {
        updateFormField: (state, action) => {
            const { field, value } = action.payload;
            state[field] = value;
        },
        setformErrors: (state, action) => {
            state.errors = action.payload;
        },
        loadStudentForEdit: (state, action) => {
            const { id, name, house, year } = action.payload;
            state.editingId = id;
            state.name = name;
            state.house = house;
            state.year = String(year);
            state.errors = {};
        },
        resetForm: (state) => {
            state.editingId = initialState.editingId;
            state.name = initialState.name;
            state.house = initialState.house;
            state.year = initialState.year;
            state.errors = initialState.errors;
        }
    }
});

export const { updateFormField, setformErrors, loadStudentForEdit, resetForm } = FormSlice.actions;
export default FormSlice.reducer;
