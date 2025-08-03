import { useSelector } from "react-redux";
import { Link } from "react-router";

const SideBar = () => {
    const isOpen = useSelector(store => store.navigation?.isSideBarOpen);

    if(!isOpen) return null;


    return (
        <div className="p-4 shadow-lg w-[10%]">
            <Link to='/'>
                <p>Home</p>
            </Link>
            {["1", "2", "3"].map(() => (
                <div className="py-4">
                    <h1>Subscribtions</h1>
                    <ul>
                        <li>Music</li>
                        <li>Music</li>
                        <li>Music</li>
                        <li>Music</li>
                    </ul>
                </div>
            ))}
        </div>
    );
};

export default SideBar;