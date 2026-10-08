import { cn } from "@TailwindMerge";

export default function HomeHeader() {
    return (
        <div className="bg-blue-200 max-sm:mx-2 md:px-8 md:mx-10 max-sm:rounded-2xl md:rounded-2xl">
        <div className={cn(
            //Container
            "container",

            //Grid
            "grid max-sm:grid-cols-1 max-sm:grid-rows-[auto_auto_auto] sm:grid-cols-1 sm:grid-rows-[auto_auto_auto] max-sm:grid-flow-row sm:grid-flow-row",
            "md:grid-cols-2 md:grid-rows-1",

            //Margin
            "max-sm:mt-2 md:mt-8 mx-auto",
        )}>
            <div className={cn(
                "contents md:flex md:justify-start md:flex-col",
                "md:mt-4 xl:mt-15", 
                "max-sm:gap-y-0 sm:gap-y-0 md:gap-y-6 lg:gap-y-8")}>
            <h2 className={cn(
                "max-sm:mt-5 max-md:mt-5 md:mt-3",
                "max-sm:text-[40px] sm:text-[60px] md:text-4xl lg:text-[60px] xl:text-7xl", 
                "max-sm:px-5")}>Berkomitmen Memberikan yang Terbaik</h2>
            
            <p className={cn(
                "max-sm:row-start-3 sm:row-start-3 md:row-start-2", //Posisi grid untuk mobile (max-sm) & Tablet (sm)
                "max-sm:text-2xl md:text-[16px] lg:text-[22.5px] xl:text-[27px]", //Ukuran teks untuk mobile (max-sm) & Tablet (sm)
                "max-sm:mb-4 sm:pb-6 md:pb-3 max-sm:px-5"
            )}>
                Kami selalu berkomitmen untuk memberikan produk terbaik kami.
                Kami memilih ayam terbaik dari penjuru negeri demi menghadirkan produk
                yang berkulitas.
            </p> 
            </div>

            <div className="max-sm:row-start-2 sm:row-start-2 md:col-start-2 md:row-start-1 lg:mt-8 md:pb-0 md:mb-0">
            <img src="./home_header.png" className="max-sm:scale-80 sm:scale-90 md:scale-100 lg:ml-4 xl:ml-10"/>
            </div>
        </div>
    </div>
    )
}