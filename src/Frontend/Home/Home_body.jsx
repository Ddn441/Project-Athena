import { cn } from "@TailwindMerge";

export default function Home_body() {
    return (
        <div className="container max-sm:mt-4">
            <div className={cn(
                //Grid
                "grid",

                //Pengaturan Grid Mobile
                "max-sm:grid-cols-1 max-sm:grid-rows-[auto_auto_auto] max-sm:grid-flow-row max-sm:gap-y-3.5",
                "max-sm:mx-1 max-sm:px-2",

                //Pengaturan Grid Mobile Landscape-Tablet mini
                "sm:grid-cols-[auto_auto] sm:grid-flow-col sm:gap-y-3",

                //Pengaturan Grid Tablet 
                "xl:grid-cols-[600px_auto]"


            )}>
                {
                /*
                 Pada mobile, ada 3 baris 
                 Pada tablet ada 2 kolom dan 1 baris
                 Untuk Gambar pada mobile ada di urutan pertama
                 dan urutan kolom pertama pada tablet ke atas
                 */
                }

                {/* Gambar */}
                <div className={cn(
                    // Posisi untuk mobile
                    "max-sm:row-start-1 max-sm:scale-98",
                    
                    // Posisi untuk Tablet
                    "sm:col-start-1 max-sm:ml-2 ml-6",

                    "md:flex md:items-end md:justify-center"
                )}>
                    <img src="./home_body1.png" alt="Home Body 1"/>
                </div>
                {/* Gambar */}
                
                {/* Judul */}
                <div className={cn(
                    // Posisi untuk Mobile
                    "max-sm:ml-3",

                    //Posisi untuk tablet
                    "sm:col-start-2",

                    //Layout untuk tablet
                    "sm:mt-11"
                )}>
                    <h2 className={cn(
                        //Untuk mobile layar kecil
                        "max-sm:text-6xl font-bold sm:text-[30px] max-sm:ml-auto sm:ml-auto md:ml-5 max-lg:ml-5",
                        //Untuk laptop
                        "lg:text-5xl lg:mt-4"

                    )}>Produksi dilakukan dengan higienis</h2>
                    <p className={cn(
                        "max-sm:hidden", //Sembunyikan di HP
                        "sm:text-[17px] sm:font-normal sm:mt-3.5",
                        "md:mr-7",
                        "lg:mt-7 lg:text-2xl lg:mr-7 max-lg:ml-5"
                    )}>
                        Oetomo Lanjar Rahajeng selalu melakukan proses produksi dengan higienis.
                        Daging ayam selalu dirposes dengan bersih dan melalui QC yang ketat.
                        Memastikan daging ayam yang sampai ke konsumen adalah daging yang berkaulitas.

                    </p>
                </div>
                {/* Judul */}

                <div className="max-sm:block sm:hidden">
                <div className="max-sm:h-auto max-sm:w-auto bg-blue-200 max-sm:mt-5">
                    <p className="p-4 max-sm:text-2xl">
                        Oetomo Lanjar Rahajeng selalu melakukan proses produksi dengan higienis.
                        Daging ayam selalu dirposes dengan bersih dan melalui QC yang ketat.
                        Memastikan daging ayam yang sampai ke konsumen adalah daging yang berkaulitas.
                    </p>
                </div>
                </div>

            </div>

        </div>
    )
}