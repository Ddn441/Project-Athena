//Sejarah Perusahaan

import { cn } from "@TailwindMerge";

export default function Home2() {
    return (
        <div className="">
            <div className={cn(
                //Grid
                "grid",

                //Grid Mobile
                "max-sm:grid-rows-3 sm:grid-rows-3",

                //Grid Desktop
                "md:grid-cols-2 md:grid-rows-1",

                //Margin
                "max-sm:mt-4 sm:mt-4 md:mt-8",

                "md:bg-amber-600 md:mx-5"

            )}>

                {/* Gambar */}
                <div className={cn(
                    "max-sm:row-start-2 sm:row-start-2 md:col-start-1",
                )}>
                    <img />
                </div>
                {/* Gambar */}

                {/* Grid 2 (khusus Desktop) */}
                <div className="max-sm:hidden sm:hidden md:block md:col-start-2">
                    <div className="grid grid-rows-[auto_auto]">
                        <h2 className="text-3xl font-bold p-3.5">Sejak 2018 berdedikasi untuk memberikan produk terbaik</h2>
                        <p className="text-xl p-3.5">
                            Sejak 2018, Oetomo Lanjar Rahajeng telah memusatkan perhatiannya kepada kualitas.
                            Dengan pengalaman yang luas dalam industri ayam, kami telah mengembangkan proses produksi yang ketat untuk memastikan bahwa setiap produk yang kami hasilkan memenuhi standar rasa yang diiginkan.
                        </p>
                    </div>
                </div>
                {/* Grid 2 (khusus Desktop) */}

            </div>
        </div>
    );
}