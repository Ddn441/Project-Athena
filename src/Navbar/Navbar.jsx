import react from "react";
import Hamburger from "./Hamburger.jsx";
import MainIcon from "./MainIcon.jsx";
import DekstopMenu from "./DesktopMenu.jsx";

export default function Navbar() {
    return (
        <nav className="sticky top-0 w-full mx-auto flex justify-between items-center">
            <div className="
                bg-gray-100/80 backdrop-blur-md w-full h-12 flex justify-between md:h-14">
                <MainIcon />
                <DekstopMenu />
                <Hamburger />
            </div>
        </nav>
    );
}