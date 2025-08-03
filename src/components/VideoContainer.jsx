import { useEffect, useState } from "react";
import { YOUTUBE_URL } from "../utils/constants";
import VideoCard from "./VideoCard";
import { Link } from "react-router";

const VideoContainer = ({videoData}) => {

    const [videos, setVideos] = useState([]);
    const getVideos = async() => {
        const response = await fetch(YOUTUBE_URL);
        const data = await response.json();
        setVideos(data.items);
    }

    useEffect(()=> {
        if(videoData) {
            setVideos(videoData);
        } else {
            getVideos();
        }
    }, [videoData]);

    return (
        <div className="flex flex-wrap">
            {videos.map((video =>  (
                <Link className="w-[31%]" to={'watch?v=' + video.id} key={video.id}>
                    <VideoCard info={video} key={video.id} />
                </Link>
            ))) }
        </div>
    );
};

export default VideoContainer;