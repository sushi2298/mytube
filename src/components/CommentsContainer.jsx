

const data = [
    {
        name: "Shab",
        comment: "ahdgja ajdhkjash jahd akjshfkajhsd",
        replies: [
            {
                name: "Shab",
                comment: "ahdgja ajdhkjash jahd akjshfkajhsd",
                replies: []
            },
            {
                name: "Shab",
                comment: "ahdgja ajdhkjash jahd akjshfkajhsd",
                replies: [
                    {
                        name: "Shab",
                        comment: "inner",
                        replies: [{
                            name: "Shab",
                            comment: "abc",
                            replies: [
                                {
                                    name: "sushi",
                                    comment: "xyz",
                                    replies: []
                                }
                            ]
                        },]
                    },
                ]
            },
        ]
    },
    {
        name: "Shab",
        comment: "ahdgja ajdhkjash jahd akjshfkajhsd",
        replies: [
            {
                name: "Shab",
                comment: "ahdgja ajdhkjash jahd akjshfkajhsd",
                replies: []
            },
            {
                name: "Shab",
                comment: "ahdgja ajdhkjash jahd akjshfkajhsd",
                replies: []
            },
            {
                name: "Shab",
                comment: "ahdgja ajdhkjash jahd akjshfkajhsd",
                replies: []
            },
            {
                name: "Shab",
                comment: "ahdgja ajdhkjash jahd akjshfkajhsd",
                replies: [
                    {
                        name: "Shab",
                        comment: "inner",
                        replies: [{
                            name: "Shab",
                            comment: "abc",
                            replies: []
                        },]
                    },
                ]
            },
        ]
    },
    {
        name: "Shab",
        comment: "ahdgja ajdhkjash jahd akjshfkajhsd",
        replies: []
    },
    {
        name: "Shab",
        comment: "ahdgja ajdhkjash jahd akjshfkajhsd",
        replies: []
    },
    {
        name: "Shab",
        comment: "ahdgja ajdhkjash jahd akjshfkajhsd",
        replies: []
    }
]

const Comment = ({data}) => {
    return (
        <div className="flex">
            <img
                alt="userIcon"
                src="https://static.vecteezy.com/system/resources/thumbnails/002/318/271/small_2x/user-profile-icon-free-vector.jpg"
                className="h-12 p-2"
            />
            <div className="p-1">
                <p className="font-semibold">{data.name}</p>
                <p>{data.comment}</p>
                {
                    data.replies?.length > 0 && <CommentList list={data.replies} />
                }
            </div>
        </div>
    )
}

const CommentList = ({list}) => {
    return list.map((comment, index) => (
                <Comment data={comment} key={`${comment.name}_${index}`} />
            ))
}

const CommentsContainer = () => {
    return (
        <div className="p-2 m-2">
            <h1 className="font-semibold text-xl pb-4">Comments</h1>
            <CommentList list={data} />
        </div>
    )
}

export default CommentsContainer;