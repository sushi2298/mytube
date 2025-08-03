import { useDispatch } from "react-redux";
import { toggleSideBar } from "../utils/slices/navigationSlice";
import Search from "./Search";

const Header = () => {
    const dispatch = useDispatch();

    const toggleMenu = () => {
        dispatch(toggleSideBar());
    }

    return (
        <div className="flex justify-between p-4 shadow-md fixed top-0 w-full bg-white">
            <div className="flex items-center">
                <img
                    alt="menu"
                    src="https://www.svgrepo.com/show/312300/hamburger-menu.svg"
                    className="h-8 pr-4 hover:cursor-pointer"
                    onClick={toggleMenu}
                />
                <img
                    alt="logo"
                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/YouTube_2024.svg/960px-YouTube_2024.svg.png"
                    className="h-6"
                />
            </div>
            <Search />
            <div className="flex">
                <img 
                    alt="user"
                    src="https://static.vecteezy.com/system/resources/thumbnails/002/318/271/small_2x/user-profile-icon-free-vector.jpg"
                    className="h-8"
                />
            </div>
        </div>
    );
};

export default Header;