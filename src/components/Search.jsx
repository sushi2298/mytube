import { useEffect, useState } from "react";
import { SEARCH_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addSuggestion } from "../utils/slices/searchSlice";
import { Link } from "react-router";

const Search = () => {

    const [searchTxt, setSearch] = useState("");
    const [suggestions, setSuggesstions] = useState([]);
    const [showSuggestions, setShow] = useState(false);

    const suggestionCache = useSelector(store => store.search);
    const dispatch = useDispatch();

    const handleSearchInput = (e) => {
        setSearch(e.target.value);
    };

    const getSuggestions = async() => {
        const response = await fetch(SEARCH_URL + searchTxt);
        const data = await response.json();
        setSuggesstions(data[1]);
        dispatch(addSuggestion({key: searchTxt, value: data[1]}));
    }

    useEffect(() => {
        const myDebounce = searchTxt && setTimeout(() => { // starts a timer for 200ms
            if(suggestionCache[searchTxt]) {
                setSuggesstions(suggestionCache[searchTxt])
            } else {
                getSuggestions();
            }
        }, 200);

        return () => {
            clearTimeout(myDebounce); // the timer clears on next kwy storke
            // but if the time is > 200ms then it won't have anything to clear
            // if the time is < 200ms then it have timer to clear
            // when the key is pressed within 200 ms then the old timer clears and new time gets added
            // this is how this acts as debounce
        }
    }, [searchTxt]);

    return (
        <div className="flex flex-1 justify-center">
            <div className="flex flex-1 bg-gray-200 rounded-2xl border-gray-400 border-[1px] max-w-2xl">
                <input
                    type="text"
                    placeholder="Search"
                    value={searchTxt}
                    className="flex-1 bg-gray-100 rounded-s-2xl border-gray-400 border-r px-4 focus:outline-1 focus:outline-blue-500"
                    onChange={handleSearchInput}
                    onFocus={() => setShow(true)}
                />
                { showSuggestions && searchTxt && suggestions.length > 0 && <div className="absolute flex-1 w-1/3 bg-white px-1 mt-8 py-2 rounded-xl">
                    <ul className="flex-1 ">
                        {suggestions.map((sug) => (
                            <Link className="flex flex-1" to={'/results?search_query=' + sug } onClick={() => setShow(false)}>
                                <li className="flex flex-1 my-1 hover:bg-gray-100">
                                    <img
                                        alt="search"
                                        src="https://icons.veryicon.com/png/o/miscellaneous/light-e-treasure-3/search-286.png"
                                        className="w-6 h-6 p-1"
                                    />
                                    {sug}
                                </li>
                            </Link>
                        ))}
                    </ul>
                </div>
                }
                <img
                    alt="search"
                    src="https://icons.veryicon.com/png/o/miscellaneous/light-e-treasure-3/search-286.png"
                    className="w-8 h-8 p-1 mx-2"
                /> 
            </div>
            <img
                alt="mic"
                src="https://www.iconpacks.net/icons/1/free-microphone-icon-342-thumb.png"
                className="h-8 p-1 mx-1 bg-gray-200 rounded-2xl"
            />
        </div>
    )
};

export default Search;