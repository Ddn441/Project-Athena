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
                "sm:grid-cols-2 sm:grid-flow-col sm:gap-y-3",

                //Pengaturan Grid Tablet 
                "md:grid-cols-2"

            )}>
                {
                /*
                 Pada mobile, ada 3 baris 
                 Pada tablet ada 2 kolom dan 1 baris
                 Untuk Gambar pada mobile ada di urutan pertama
                 dan urutan kolom pertama pada tablet ke atas
                 */
                }
                <div className={cn(
                    // Posisi untuk mobile
                    "max-sm:row-start-1 max-sm:scale-98",
                    
                    // Posisi untuk Tablet
                    "sm:col-start-1 max-sm:ml-2 ml-6",
                )}>
                    <img src="./home_body1.png" alt="Home Body 1" />
                </div>

                <div className={cn(
                    // Posisi untuk Mobile
                    "max-sm:ml-3",

                    //Posisi untuk tablet
                    "sm:col-start-1"
                )}>
                    <h2 className={cn(
                        //Untuk mobile layar kecil
                        "max-sm:text-[40px] max-sm:font-bold"
                    )}>Produksi dilakukan dengan higienis</h2>
                </div>

                <div className="max-sm:h-20 md:h-20 max-sm:w-20 bg-blue-200"></div>

            </div>

        </div>
    )
}