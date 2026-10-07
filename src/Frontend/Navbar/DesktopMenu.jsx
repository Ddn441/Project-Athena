import { useLayoutEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { cn } from '@TailwindMerge';

const NavMenu = [
    {id: 'Home', label: 'Home', path: '/home', icon:(
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
        </svg>
    )},
    {id: 'Product', label: 'Product', path: '/product', icon:(
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="m20.25 7.5-.625 10.632a2.25 2.25 0 0 1-2.247 2.118H6.622a2.25 2.25 0 0 1-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z" />
        </svg>
    )},
    {id: 'Contact', label: 'Contact', path: '/contact', icon:(
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
        </svg>
    )},
    {id: 'Career', label: 'Career', path: '/career', icon:(
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 0 0 .75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 0 0-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0 1 12 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 0 1-.673-.38m0 0A2.18 2.18 0 0 1 3 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 0 1 3.413-.387m7.5 0V5.25A2.25 2.25 0 0 0 13.5 3h-3a2.25 2.25 0 0 0-2.25 2.25v.894m7.5 0a48.667 48.667 0 0 0-7.5 0M12 12.75h.008v.008H12v-.008Z" />
        </svg>
    )},
    {id: 'About', label: 'About', path: '/about', icon:(
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
        </svg>
    )}
];

export default function DesktopMenu() {
    const location = useLocation();
    const navRef = useRef(null);
    const linkRefs = useRef({}); 
    const [capsule, setCapsule] = useState({ x: 0, width: 0 });
    
    useLayoutEffect(() => {
        const updateCapsule = () => {
            const activeLink = linkRefs.current[location.pathname];

            if(!navRef.current || !activeLink) return;

            setCapsule({
                x: activeLink.offsetLeft,
                width: activeLink.offsetWidth,
            });
        };
    updateCapsule();

    const observer = new ResizeObserver(updateCapsule);
    if(navRef.current) observer.observe(navRef.current);

     return () => observer.disconnect();
            }, [location.pathname]);

    return (
        <nav ref={navRef}
        className="relative hidden md:flex justify-center items-center gap-4 right-0 mr-3.5"
        >
            <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 rounded-full bg-zinc-800 h-9 mt-2.5"
                initial={false}
                animate={{ x: capsule.x, width: capsule.width}}
                transition={{ type: "spring", stiffness: 380, damping: 80 }}
                />

            {NavMenu.map((menu) => {
                const active = location.pathname === menu.path;

                    return (
                        <NavLink
                            key={menu.id}
                            to={menu.path}
                            ref={(node) => {
                                linkRefs.current[menu.path] = node;
                            }}
                            className = {cn(
                            "relative z-10 flex items-center justify-center gap-2 p-2 rounded-full text-sm",
                            "hover:scale-110 transition-transform duration-300",
                            active 
                                ? "text-white"
                                : "text-black"
                            )}>
                            <span className='relative z-10'>{menu.icon}</span>
                            <span className='relative z-10'>{menu.label}</span>
                        </NavLink>
                    )
            })}           
        </nav>
    );
}