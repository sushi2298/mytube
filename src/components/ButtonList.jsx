import Button from "./Button";

const ButtonList = () => {
    const list = ["Trending", "News", "Sports", "Movies", "Music", "Art", "Yoga", "Cooking", "Rain", "Nature", "Painting", "Meditation"]
    return (
        <div className="flex">
            {
                list.map((item) => <Button name={item} />)
            }
        </div>
    );
};

export default ButtonList;