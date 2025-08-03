import { createSlice } from "@reduxjs/toolkit";

const navigationSlice = createSlice({
    name: "navigation",
    initialState: {
        isSideBarOpen: false,
    },
    reducers: {
        toggleSideBar: (state) => {
            state.isSideBarOpen = !state.isSideBarOpen;
        },
        closeSideBar: (state) => {
            state.isSideBarOpen = false;
        }
    }
});

export const { toggleSideBar, closeSideBar } = navigationSlice.actions;

export default navigationSlice.reducer;