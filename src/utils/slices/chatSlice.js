import { createSlice } from "@reduxjs/toolkit";
import { OFFSET_LIVE_CHAT } from "../constants";

const chatSlice = createSlice({
    name: "chat",
    initialState: {
        data: []
    },
    reducers: {
        addChats: (state, action) => {
            state.data.splice(OFFSET_LIVE_CHAT, 1);
            state.data.unshift(action.payload);
        }
    }
});

export const { addChats } = chatSlice.actions;

export default chatSlice.reducer;