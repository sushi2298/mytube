
const VideoCard = ({info}) => {
    const { snippet, statistics } = info;
    const { title, channelTitle, publishedAt, thumbnails } = snippet;
    const { viewCount, } = statistics;
    return (
        <div className="p-2 m-2 shadow-md flex flex-col">
            <img className="rounded-lg" src={thumbnails.high.url} alt="thumbnail" />
            <p className="font-semibold text-lg">{title}</p>
            <p>{channelTitle}</p>
            <p>{viewCount}</p>
        </div>
    )
}

export default VideoCard;