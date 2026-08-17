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
                    "absolute overflow-auto",
                    // Warna background, border, dan round pojok
                    "right-0 bg-white/80 backdrop-blur-md w-44 h-auto border-gray-400 border-2 rounded-lg",
                    // Margin kanan tombol
                    "mr-3.5", 
                    // Animasi
                    "origin-top transition duration-700 ease-in-out transform",
                    isOpen
                        ? "scale-y-100 opacity-100 pointer-events-auto" // True
                        : "scale-y-0 opacity-0 pointer-events-none ease-out" // False
                    )}>
                  {/* ISI MENU HAMBURGER */}
                  <div className="container flex flex-col">
                    <div className="flex flex-col gap-1.5 p-3 gap-y-3"> {/* Tata Letak */}
                       
                        <button className={cn(  // Tombol HOME
                            "bg-black w-full h-7 rounded-full",
                            "flex items-center justify-start p-2 gap-x-2.5",
                            "text-white text-sm",
                            "active:scale-90 active:bg-zinc-700 transition-transform duration-300",
                            "transition duration-700 ease-in",
                            isOpen 
                                ? "scale-100 opacity-100 delay-650 pointer-events-auto"
                                : "scale-75 opacity-0 pointer-events-none"
                            )}>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-4">
                                <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
                            </svg>
                            <span>Home</span>
                        </button>

                        <button className={cn( // Tombol PRODUCT
                            "bg-black w-full h-7 rounded-full",
                            "flex items-center justify-start p-2 gap-x-2.5",
                            "text-white text-sm",
                            "active:scale-90 active:bg-zinc-700 transition-transform duration-300",
                            "transition duration-700 ease-in",
                            isOpen 
                                ? "scale-100 opacity-100 delay-1000 pointer-events-auto"
                                : "scale-75 opacity-0 pointer-events-none"

                            )}>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-4">
                                <path strokeLinecap="round" strokeLinejoin="round" d="m20.25 7.5-.625 10.632a2.25 2.25 0 0 1-2.247 2.118H6.622a2.25 2.25 0 0 1-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z" />
                            </svg>
                        <span>Product</span>
                        </button>

                        <button className={cn( // Tombol CONTACT US
                            "bg-black w-full h-7 rounded-full",
                            "flex items-center justify-start p-2 gap-x-2.5",
                            "text-white text-sm",
                            "active:scale-90 active:bg-zinc-700 transition-transform duration-300",
                            "transition duration-700 ease-in",
                            isOpen 
                                ? "scale-100 opacity-100 delay-1500 pointer-events-auto"
                                : "scale-75 opacity-0 pointer-events-none"
                            )}>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-4">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                            </svg>
                            <span>Contact Us</span>
                        </button>

                         <button className={cn( // Tombol CARRER
                            "bg-black w-full h-7 rounded-full",
                            "flex items-center justify-start p-2 gap-x-2.5",
                            "text-white text-sm",
                            "active:scale-90 active:bg-zinc-700 transition-transform duration-300",
                            "transition duration-700 ease-in",
                            isOpen 
                                ? "scale-100 opacity-100 delay-1800 pointer-events-auto"
                                : "scale-75 opacity-0 pointer-events-none"

                            )}>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-4">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 0 0 .75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 0 0-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0 1 12 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 0 1-.673-.38m0 0A2.18 2.18 0 0 1 3 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 0 1 3.413-.387m7.5 0V5.25A2.25 2.25 0 0 0 13.5 3h-3a2.25 2.25 0 0 0-2.25 2.25v.894m7.5 0a48.667 48.667 0 0 0-7.5 0M12 12.75h.008v.008H12v-.008Z" />
                            </svg>
                            <span>Career</span>
                        </button>

                        <button className={cn( // Tombol ABOUT US
                            "bg-black w-full h-7 rounded-full",
                            "flex items-center justify-start p-2 gap-x-2.5",
                            "text-white text-sm",
                            "active:scale-90 active:bg-zinc-700 transition-transform duration-300",
                            "transition duration-700 ease-in",
                            isOpen 
                                ? "scale-100 opacity-100 delay-2000 pointer-events-auto"
                                : "scale-75 opacity-0 pointer-events-none"
                            )}>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-4">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                            </svg>
                            <span>About Us</span>
                        </button>
                    </div> {/* Container Grid */}
                  </div>
                </div>
            </nav>
        );
    
}