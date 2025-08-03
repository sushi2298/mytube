import { createSlice } from "@reduxjs/toolkit";

const searchSlice = createSlice({
    name: 'search',
    initialState: {
        // "text": ["text"]
    },
    reducers: {
        addSuggestion: (state, action) => {
            const { key, value } = action.payload;
            state[key] = value;
        }
    }
});

export const { addSuggestion } = searchSlice.actions;

export default searchSlice.reducer;