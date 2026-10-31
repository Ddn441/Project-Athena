import { motion } from "motion/react";
import { cn } from "@TailwindMerge";

const partnerName = [
    { id: 1, name: "Mitra Toko Malata" },
    { id: 2, name: "Mitra Toko Adi Saputra" },
    { id: 3, name: "Mitra Toko Hanum" },
    { id: 4, name: "Mitra Toko Nabil" },
    { id: 5, name: "Mitra Toko Rafi" },
    { id: 6, name: "Mitra Toko Ikhsan" }
];
// Nanti dilanjutkan input data partnerName
// Next setel framer motion loop

export default function Partner() {
    return (
        <section>
            <div className={cn(
                "grid",

                //Untuk Mobile atau Ponsel
                "max-md:grid-cols-1 max-md:grid-rows-[auto_auto]",
                "max-md:px-3 max-md:mt-8",

                //Untuk Tablet dan Desktop
                "md:grid-cols-[auto_auto] md:grid-rows-1",

                "md:mt-10 md:p-5"
            )}>
                <div className="max-md:row-start-1 md:col-start-1">
                    <div className={cn(
                        "bg-blue-400",

                        //Untuk mobile/ponsel
                        "max-md:row-start-1 max-md:rounded-t-3xl",

                        // Untuk Tablet dan desktop
                        "md:w-80 md:h-60 md:rounded-tl-3xl md:rounded-bl-3xl"
                    )}>
                        <div className="grid grid-rows-[auto_auto] grid-flow-col p-5 gap-y-4">
                            <h1 className="max-md:text-2xl md:text-3xl font-bold">Bermitra dengan UMKM</h1>
                            <p>Kami memberdayakan UMKM, mendukung mereka dan memastikan produk kami dapat dijangkau masyarakat luas</p>
                        </div>
                    </div>
                </div>
                <div className={cn()}>

                </div>
            </div>
        </section>
    );
}