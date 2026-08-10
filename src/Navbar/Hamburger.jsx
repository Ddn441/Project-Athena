import react from "react";
import { useState } from "react";

export default function Hamburger() { 
    const [isOpen, setIsOpen] = useState(false); 
    const toggleMenu = () => {setIsOpen(!isOpen)};
        return ( 
            <nav className="md:hidden relative"> 
                <button 
                onClick={toggleMenu} 
                className ="bg-gray-600 w-9 h-6 p-3.5 text-white relative rounded-sm mr-4 mt-2.5">
                    <div className="absolute top-1.75 inset-x-1.5 ml-[1/4px]">

                        <span className={`block w-6 h-0.5 bg-white mb-1
                            ${isOpen 
                                ? "transition duration-500 ease-in-out rotate-45 translate-y-1.5" 
                                : "transition duration-500 ease-in-out rotate-0 translate-y-0"}`}>
                        </span>
                        
                        <span className={`block w-6 h-0.5 bg-white mb-1
                            ${isOpen
                                ? "transition duration-300 opacity-0"
                                : "transition duration-500 ease-in-out opacity-100"
                            }`}>
                        </span>

                        <span className={`block w-6 h-0.5 bg-white
                            ${isOpen 
                                ? "transition duration-750 ease-in-out -rotate-45 -translate-y-1.5" 
                                : "transition duration-750 ease-in-out rotate-0 translate-y-0"
                            }`}>
                        </span>
                    </div>
                </button>

                    <div className={`absolute right-0 bg-white w-44 h-48 border-gray-400 border-2 rounded-lg mr-3.5 origin-top transition-all duration-700 ease-in-out transform
                            ${isOpen 
                                ? "scale-y-100 opacity-100 pointer-events-auto" 
                                : "scale-y-0 opacity-0 pointer-events-none"
                            }`}>
                        <div> {/* KONTEN MENU : maunya icon svg | nama menu */} 
                            {/* METODE : Grid [] [] */}
                        </div>
                    </div>
            </nav>
        );
    
}