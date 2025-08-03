
const ChatMessage = ({message, name}) => {
    return (
        <div className="flex items-center px-4 py-1">
            <img
                alt="userIcon"
                src="https://static.vecteezy.com/system/resources/thumbnails/002/318/271/small_2x/user-profile-icon-free-vector.jpg"
                className="h-8 pr-2"
            />
            <div className="flex gap-1">
                <p> <span className="font-semibold">{name}{" "}</span>
                    <span>{message}</span>
                </p>
                
            </div>
        </div>
    )
};

export default ChatMessage;