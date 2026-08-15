import react from 'react';
import { cn } from '@TailwindMerge';

export default function DesktopMenu() {
    return (
        <nav className="hidden md:flex justify-center items-center gap-4 right-0 mr-3.5">
            
            {/* Struktur : |Icon| Text */}
            <div className="flex gap-2 h-7 w-24 bg-slate-900 text-white text-sm rounded-full items-center justify-center shadow-md hover:scale-105 transition-all duration-500">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
                </svg>

                <div>Home</div>

            </div>
            
            <div>About</div>
            <div>Services</div>
            <div>Contact</div>
        </nav>
    );
}