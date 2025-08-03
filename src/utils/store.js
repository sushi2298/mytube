import { configureStore } from "@reduxjs/toolkit";
import navigationSlice from "./slices/navigationSlice";
import searchSlice from "./slices/searchSlice";
import chatSlice from "./slices/chatSlice";

const store = configureStore({
    reducer: {
        navigation: navigationSlice,
        search: searchSlice,
        chat: chatSlice
    }
});

export default store;