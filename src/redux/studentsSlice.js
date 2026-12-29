import { createSlice } from "@reduxjs/toolkit";

const initialState = [
    { id: 1, name: "Cedric Diggory", house: "Poufsouffle", year: 6, points: 90 },
    { id: 2, name: "Cho Chang", house: "Serdaigle", year: 6, points: 65 },
    { id: 3, name: "Draco Malfoy", house: "Serpentard", year: 5, points: 100 },
    { id: 4, name: "Harry Potter", house: "Gryffondor", year: 5, points: 150 },
    { id: 5, name: "Hermione Granger", house: "Gryffondor", year: 5, points: 120 },
    { id: 6, name: "Luna Lovegood", house: "Serdaigle", year: 5, points: 80 },
    { id: 7, name: "Neville Londubat", house: "Gryffondor", year: 5, points: 75 },
    { id: 8, name: "Pansy Parkinson", house: "Serpentard", year: 5, points: 55 }
];

const studentSlice = createSlice({
    name: "Students",
    initialState,
    reducers: {
        addStudent: (state, action) => {
            const maxId = state.reduce((max, s) => (s.id > max ? s.id : max), 0);
            const newStudent = {
                id: maxId + 1,
                points: 0,
                ...action.payload
            };
            state.push(newStudent);
        },
        modifiedstudent: (state, action) => {
            const foundStudent = state.find((stu) => stu.id === action.payload.id);
            if (foundStudent) {
                foundStudent.name = action.payload.name;
                foundStudent.house = action.payload.house;
                foundStudent.year = Number(action.payload.year);
            } else {
                console.log("student does not exist !!!");
            }
        },
        deleteStudent: (state, action) => {
            return state.filter((s) => s.id !== action.payload);
        },
        awardPoints: (state, action) => {
            const id = typeof action.payload === "object" ? action.payload.id : action.payload;
            const foundStudent = state.find((stu) => stu.id === id);
            if (foundStudent) {
                foundStudent.points += 10;
            } else {
                console.log("student does not exist !!!");
            }
        },
        removePoints: (state, action) => {
            const id = typeof action.payload === "object" ? action.payload.id : action.payload;
            const foundStudent = state.find((stu) => stu.id === id);
            if (foundStudent) {
                foundStudent.points = Math.max(0, foundStudent.points - 10);
            } else {
                console.log("student does not exist !!!");
            }
        },
    }
});

export const { addStudent, modifiedstudent, deleteStudent, awardPoints, removePoints } = studentSlice.actions;
export default studentSlice.reducer;
