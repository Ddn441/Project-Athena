import { cn } from "@TailwindMerge";

export default function HomeHeader() {
    return (
        <div className="bg-blue-200 md:px-8 md:mx-10 md:rounded-2xl">
        <div className={cn(
            //Container
            "container",

            //Grid
            "grid max-sm:grid-cols-1 max-sm:grid-rows-3 sm:grid-cols-1 sm:grid-rows-3 max-sm:grid-flow-row sm:grid-flow-row",
            "md:grid-cols-2 md:grid-rows-1",

            //Margin
            "mt-8 mx-auto",
        )}>
            <div className="contents md:flex md:justify-start md:mt-8 lg:mt-20 md:flex-col md:gap-y-8">
            <h2 className="md:text-5xl lg:text-7xl">Berkomitmen Memberikan yang Terbaik</h2>
            <p className="max-sm:row-start-3 sm:row-start-3 md:row-start-2">
                Kami selalu berkomitmen untuk memberikan produk terbaik kami.
                Semua diolah dengan higienis
            </p>
            </div>

            <div className="max-sm:row-start-2 sm:row-start-2 md:col-start-2 md:row-start-1 lg:mt-8">
            <img src="./home_header.png"/>
            </div>
        </div>
    </div>
    )
}