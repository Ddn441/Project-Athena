import { clsx } from 'clsx'; // clsx adalah library untuk menggabungkan className secara kondisional
import { twMerge } from 'tailwind-merge'; // library buat join className & hapus duplikat class Tailwind

export function cn(...inputs) {
    return twMerge(clsx(inputs));
}

// ... inputs adalah operator spread untuk joining banyak class