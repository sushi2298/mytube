import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { closeSideBar } from "../utils/slices/navigationSlice";
import { useSearchParams } from 'react-router';
import CommentsContainer from './CommentsContainer';
import LiveChat from "./LiveChat";

const WatchContainer = () => {
    const dispatch = useDispatch();
    const [searchParams] = useSearchParams();

    useEffect(() => {
        dispatch(closeSideBar());
    }, [dispatch]);

    return (
        <div className="py-4 pl-[5%] w-full h-screen">
            <div className="flex w-full h-[75%] overflow-hidden">
            <iframe
                width="1200"
                height="700"
                src={"https://www.youtube.com/embed/" + searchParams.get("v")}
                title="YouTube video player"
                frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin"
                allowfullscreen
            >
            </iframe>
            <LiveChat />
            </div>
            <CommentsContainer/>
            
        </div>
    )
};

export default WatchContainer;