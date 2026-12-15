import { cn } from "@TailwindMerge";

const footerContent = [
    {
        grid: 1,
        title: "Hubungi Kami",
        desc: "Anda dapat menghubungi kami pada kontak berikut terkait kerjasama, produk, dan informasi tambahan lainnya."
    },
    {
        grid: 2,
        title: "Lokasi",
        desc: "Jl."
    },
    {
        grid: 3,
        title: "Tentang Kami",
        desc: "Kami adalah perusahaan yang bergerak di bidang produksi dan distribusi ayam beku."
    }
]

export default function Footer() {
    return (
        <footer>
            <div className="bg-blue-400 w-full h-auto mt-10">
                <div className={cn(
                    "grid",

                    //Untuk Tablet dan Laptop
                    "md:grid-cols-[1fr_2px_1fr_2px_1fr] md:grid-rows-1",
                    
                    // Untuk Ponsel
                    "max-md:grid-rows-[1fr_2px_1fr_2px_1fr] max-md:grid-cols-1"
                )}> 
                {footerContent.filter(item => item.grid === 1).map((item, index) => {
                {/* GRID 1 */}
                    return (
                    <div key={index || item.grid} className={cn(
                        //Untuk Ponsel
                        "max-md:row-start-1",

                        //Untuk Tablet dan Laptop
                        "md:col-start-1"
                    )}>

                        {/* ISI KONTEN Hubungi Kami */}

                        <div className={cn(
                            "grid",

                            "grid-rows-[auto_1fr_1fr]",
                            
                            // Tata letak / Posisi >> Ponsel
                            "max-md:ml-4 max-md:mt-3",

                            // Tata letak / Posisi
                            "md:mt-5 md:ml-3 justify-start",
                        )}>
                            <h1 className={cn(
                                
                                // Posisi
                                "row-start-1",

                                // Warna Teks
                                "text-white",

                                // Ukuran Teks & Char Font >> Ponsel
                                "max-md:text-xl max-md:font-semibold max-md:mb-4",

                                // Ukuran Teks & Char Font >> Tablet dan Laptop
                                "md:text-2xl"
                            )}> {item.title}</h1>
                            <p className="row-start-2 text-white">{item.desc}</p>
                        </div>
                        
                        {/* ISI KONTEN Hubungi Kami */}
                    
                    </div>
                    )})}

                {/* GARIS PUTIH PEMISAH */}
                    <span className={cn(
                        // Untuk Ponsel
                        "max-md:row-start-2 max-md:h-px max-md:w-auto max-md:mx-4",

                        // Untuk Tablet dan Laptop
                        "md:col-start-2 md:h-auto md:w-px md:my-3",

                        // Warna
                        "bg-white",
                    )}></span>
                {/* GARIS PUTIH PEMISAH */}


                {/* GRID 2 */}
                    <div className={cn(
                        // Untuk Ponsel
                        "max-md:row-start-3",

                        // Untuk Tablet dan Laptop
                        "md:col-start-3"
                    )}> 
                     <div className={cn(
                        "grid",

                        "grid-rows-3",
                        
                        // Tata letak / Posisi
                        "md:mt-5 justify-start",
                     )}>
                        <p>TEST</p>
                    </div>
                {/* GRID 2 */}


                </div>
            </div>
          </div>
        </footer>
    );
}