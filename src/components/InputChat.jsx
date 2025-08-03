import { useState } from "react";
import { useDispatch } from "react-redux";
import { addChats } from "../utils/slices/chatSlice";

const InputChat = () => {
    const [myText, setMyText] = useState("");
    const dispatch = useDispatch();
    const sendMessage = () => {
        dispatch(addChats({
            name: "sushi",
            message: myText
        }));
        setMyText("");
    }

    return (
        <form
            className="flex bg-gray-200 flex-1 my-2 mx-4 py-2 px-4 rounded-3xl justify-between"
            onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
            }}
        >
            <input
                type="text"
                className="flex-1 bg-gray-200 focus:outline-0"
                placeholder="Chat..."
                value={myText}
                onChange={(e) => setMyText(e.target.value)}
            />
            <button className="w-14 border border-black rounded-2xl px-2 hover:bg-gray-300">
                send
            </button>
        </form>
    )
};


export default InputChat