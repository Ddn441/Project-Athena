import { cn } from "@TailwindMerge";

export default function HomeHeader() {
    return (
        <div className="bg-blue-200 md:px-8 md:mx-10 md:rounded-2xl">
        <div className={cn(
            //Container
            "container",

            //Grid
            "grid max-sm:grid-cols-1 max-sm:grid-rows-[auto_auto_auto] sm:grid-cols-1 sm:grid-rows-[auto_auto_auto] max-sm:grid-flow-row sm:grid-flow-row",
            "md:grid-cols-2 md:grid-rows-1",

            //Margin
            "md:mt-8 mx-auto",
        )}>
            <div className="contents md:flex md:justify-start md:mt-[30px] xl:mt-[60px] md:flex-col max-sm:gap-y-0 sm:gap-y-0 md:gap-y-6 lg:gap-y-8">
            <h2 className="max-sm:mt-5 sm:mt-5 max-sm:text-[50px] sm:text-[60px] md:text-4xl lg:text-[60px] xl:text-7xl max-sm:px-5">Berkomitmen Memberikan yang Terbaik</h2>
            <p className="max-sm:row-start-3 sm:row-start-3 md:row-start-2 md:text-[14px] lg:text-[20px] md:pb-3 max-sm:px-5 max-sm:text-[18px">
                Kami selalu berkomitmen untuk memberikan produk terbaik kami.
                Kami memilih ayam terbaik dari penjuru negeri demi menghadirkan produk
                yang berkulitas.
            </p>
            </div>

            <div className="max-sm:row-start-2 sm:row-start-2 md:col-start-2 md:row-start-1 lg:mt-8 md:pb-0 md:mb-0">
            <img src="./home_header.png" className="max-sm:scale-90"/>
            </div>
        </div>
    </div>
    )
}