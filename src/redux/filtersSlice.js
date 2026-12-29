import { createSlice } from "@reduxjs/toolkit";
const filterSlice = createSlice({
    name: "filter",
    initialState: {
        selectedHouse: "ALL",
        searchItem: ""
    },
    reducers: {
        setHousefilter: (state, action) => {
            state.selectedHouse = action.payload;
        },
        setSearchTerm: (state, action) => {
            state.searchItem = action.payload;
        }
    }
});
export const { setHousefilter, setSearchTerm } = filterSlice.actions;
export default filterSlice.reducer;