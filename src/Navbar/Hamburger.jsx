import react from "react";
import { useState } from "react";
import { cn } from "@TailwindMerge";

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

                {/* PAPAN MENU HAMBURGER */}
                <div className={cn(
                    // Sifat container
                    "absolute",
                    // Warna background, border, dan round pojok
                    "right-0 bg-white w-44 h-48 border-gray-400 border-2 rounded-lg",
                    // Margin kanan tombol
                    "mr-3.5", 
                    // Animasi
                    "origin-top transition-all duration-700 ease-in-out transform",
                    isOpen 
                        ? "scale-y-100 opacity-100 pointer-events-auto" // True
                        : "scale-y-0 opacity-0 pointer-events-none" // False
                    )}>
                  {/* ISI MENU HAMBURGER */}
                  <div className="container flex flex-col">
                    <div className="grid grid-cols-[auto_1fr] gap-x-2"> {/* Tata Letak */}
                       
                        {/* Kotak Icon (kiri) */}
                        <div className={cn(
                            "col-start-1",
                            "ml-1.5 mt-1.5",
                            "bg-gray-500 w-10 h-7 rounded-md",
                            "flex items-center justify-center",
                            "text-white"
                            
                            )}>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-4">
                                <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
                            </svg>
                        </div>

                        {/* Kotak Menu (Kanan) */}
                        <div className={cn(
                            "col-start-2",
                            "mt-1.5 p-2",
                            "bg-gray-400 w-28 h-7",
                            "rounded-md",
                            "flex items-center justify-center",
                            "text-white"
                            )}> Home
                        </div>
                    </div> {/* Container Grid */}

                  </div>
                </div>
            </nav>
        );
    
}