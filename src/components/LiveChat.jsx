import { useEffect } from "react";
import ChatMessage from "./ChatMessage";
import { useDispatch, useSelector } from "react-redux";
import { addChats } from "../utils/slices/chatSlice";
import { generateRandomChat } from "../utils/helper";
import InputChat from "./InputChat";

const LiveChat = () => {
    const dispatch = useDispatch();
    const data = useSelector(store => store.chat.data);

    useEffect(() => {
        const chatInterval = setInterval(() => {
            dispatch(addChats(generateRandomChat()))
        }, 2000);

        return () => {
            clearInterval(chatInterval);
        }
    }, []);

    return (
        <div className="flex-1 border-black border rounded-lg mx-2 ">
            <h1 className="pb-2 text-l font-semibold px-4 pt-4">Top Chat</h1>
            <div className="border-b border-black pb-1" />
            <div className="flex h-[calc(100%-116px)] flex-col-reverse overflow-y-auto">
            {
                data.map((info, index) =>  <ChatMessage {...info} key={`${info.name}_${index}`} />)
            }
            </div>
            <InputChat />
        </div>
    )
};

export default LiveChat