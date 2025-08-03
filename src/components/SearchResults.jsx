import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import { YOUTUBE_SEARCH_URL } from "../utils/constants";
import ButtonList from "./ButtonList";
import VideoContainer from "./VideoContainer";

const SearchResults = () => {

    const [searchParams] = useSearchParams();
    const [videos, setVideos] = useState();

    const getSearchResults = async() => {
        const results = await fetch(YOUTUBE_SEARCH_URL(searchParams.get('search_query')));
        const data = await results.json();
        setVideos(data.items);
    }

    useEffect(() => {
        getSearchResults();
    }, [])

    return (
        <div>
            <ButtonList />
            <VideoContainer videoData={videos} />
        </div>
    )
};

export default SearchResults;