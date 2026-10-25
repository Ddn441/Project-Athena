//Sejarah Perusahaan

import { cn } from "@TailwindMerge";

export default function Home2() {
    return (
        <div className="">
            <div className={cn(
                //Grid
                "grid",

                //Grid Mobile
                "max-sm:grid-rows-[auto_auto_auto] sm:grid-rows-[auto_auto_auto] max-sm:gap-y-4",

                //Grid Desktop
                "md:grid-cols-[auto_auto] md:grid-rows-1",

                //Margin
                "max-sm:mt-4 sm:mt-4 md:mt-8",

                "md:bg-blue-300 md:mx-5"

            )}>
                {/* Grid 1 (khusus Mobile) >> Judul */}
                <div className="max-sm:block sm:block md:hidden mt-10">
                    <div className="row-start-1">
                        <h2 className="text-5xl font-bold px-4">Sejak 2018 berdedikasi untuk memberikan produk terbaik</h2>
                    </div>
                </div>
                {/* Grid 1 (khusus Mobile) >> Judul */}

                {/* Gambar */}
                <div className={cn(
                    "max-sm:row-start-2 sm:row-start-2 md:col-start-1 md:row-start-1",
                    "max-sm:px-6",
                    "md:scale-95",
                    "xl:scale-105",
                    "max-lg:p-4 md:mt-3 max-xl:mt-5",
                )}>
                    <img src="./desain_history.png" className="max-sm:scale-95 md:scale-100 lg:scale-90 object-cover" />
                </div>
                {/* Gambar */}

                {/* Grid 3 (Mobile) >> Dekripsi */}
                <div className="max-sm:block sm:block md:hidden">
                    <div className="row-start-3">
                        <div className="grid grid-cols-[auto_auto] gap-x-5">
                            <span className="bg-amber-600 w-3 h-auto ml-6"></span>
                            <p className="text-xl pr-3">
                                Sejak 2018, Oetomo Lanjar Rahajeng telah memusatkan perhatiannya kepada kualitas.
                                Dengan pengalaman yang luas dalam industri ayam, kami telah mengembangkan proses produksi yang ketat untuk memastikan bahwa setiap produk yang kami hasilkan memenuhi standar rasa yang diiginkan.
                            </p>
                        </div>
                    </div>
                </div>
                {/* Grid 3 (Mobile) >> Dekripsi */}


                {/* Grid 2 (khusus Desktop) >> Judul dan Dekripsi */}
                <div className="max-sm:hidden sm:hidden md:block md:col-start-2">
                    <div className="grid grid-rows-[auto_auto] md:gap-y-3">
                        <h2 className="md:text-4xl lg:text-5xl xl:text-6xl font-bold mt-6 ml-3">Sejak 2018 berdedikasi untuk memberikan produk terbaik</h2>
                        <p className="md:text-sm lg:text-xl xl:text-[28px] p-3 mb-4">
                            Sejak 2018, Oetomo Lanjar Rahajeng telah memusatkan perhatiannya kepada kualitas.
                            Dengan pengalaman yang luas dalam industri ayam, kami telah mengembangkan proses produksi yang ketat untuk memastikan bahwa setiap produk yang kami hasilkan memenuhi standar rasa yang diiginkan.
                            <br /><br />
                            Kami memahami bahwa untuk memberikan produk untuk semua kalangan, diperlukan perkembangan.
                            Maka dari itu, kami memutuskan untuk membentuk perseroan pada 2025 sebagai bentuk komitmen kami kepada konsumen skala luas.
                        </p>
                    </div>
                </div>
                {/* Grid 2 (khusus Desktop) >> Judul dan Dekripsi */}

            </div>
        </div>
    );
}