import { useDispatch } from "react-redux";
import { toggleSideBar } from "../utils/slices/navigationSlice";
import { useEffect, useState } from "react";
import { SEARCH_URL } from "../utils/constants";

const Header = () => {
    const dispatch = useDispatch();
    const [searchTxt, setSearch] = useState();

    const toggleMenu = () => {
        dispatch(toggleSideBar());
    }

    const handleSearchInput = (e) => {
        setSearch(e.target.value);
    };

    const getSuggestions = async() => {
        const response = await fetch(SEARCH_URL + searchTxt);
        const data = await response.json();
        console.log(data);
    }

    useEffect(() => {
        const myDebounce = setTimeout(() => { // starts a timer for 200ms
            getSuggestions();
        }, 200);

        return () => {
            clearTimeout(myDebounce); // the timer clears on next kwy storke
            // but if the time is > 200ms then it won't have anything to clear
            // if the time is < 200ms then it have timer to clear
            // when the key is pressed within 200 ms then the old timer clears and new time gets added
            // this is how this acts as debounce
        }
    }, [searchTxt])

    return (
        <div className="flex justify-between p-4 shadow-md">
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
            <div className="flex flex-1 justify-center">
                <div>
                    <div className="flex flex-1 bg-gray-200 rounded-2xl border-gray-400 border-[1px] max-w-2xl">
                        <input
                            type="text"
                            placeholder="Search"
                            value={searchTxt}
                            className="flex-1 bg-gray-100 rounded-s-2xl border-gray-400 border-r px-4 focus:outline-1 focus:outline-blue-500"
                            onChange={handleSearchInput}
                        />
                        <button>
                            <img
                                alt="search"
                                src="https://icons.veryicon.com/png/o/miscellaneous/light-e-treasure-3/search-286.png"
                                className="w-8 h-8 p-1 mx-2"
                            />
                        </button>
                        <button>
                            <img
                                alt="mic"
                                src="https://www.iconpacks.net/icons/1/free-microphone-icon-342-thumb.png"
                                className="h-8 p-1 mx-1 bg-gray-200 rounded-2xl"
                            />
                        </button>
                    </div>
                    <div>
                        <ul>
                            <li>text</li>
                            <li>text</li>
                            <li>text</li>
                            <li>text</li>
                            <li>text</li>
                            <li>text</li>
                            <li>text</li>
                        </ul>
                    </div>
                </div>
            </div>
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