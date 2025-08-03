import { Outlet } from "react-router";
import SideBar from "./SideBar";
import Header from "./Header";

const Body = () => {
    return (
        <div className="flex mt-14">
            <Header />
            <SideBar />
            <Outlet />
        </div>
    );
};

export default Body;