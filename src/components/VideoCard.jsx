
const VideoCard = ({info}) => {
    const { snippet, statistics } = info;
    const { title, channelTitle, publishedAt, thumbnails } = snippet;
    return (
        <div className="p-2 m-2 shadow-md flex flex-col">
            <img className="rounded-lg" src={thumbnails.high.url} alt="thumbnail" />
            <p className="font-semibold text-lg">{title}</p>
            <p>{channelTitle}</p>
            <p>{statistics?.viewCount}</p>
        </div>
    )
}

export default VideoCard;