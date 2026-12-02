import { cn } from "@TailwindMerge";

export default function VisiMisi() {
    return (
        <div className={cn(
            // Grid
            "grid",

            "max-sm:grid-rows-[auto_auto_auto] max-sm:grid-cols-1",

            "sm:grid-rows-[auto_auto_auto] sm:grid-cols-1",

            "md:grid-cols-[1fr_auto_auto] md:grid-rows-[auto] md:ml-15",

            //Atur margin padding 
            "max-sm:px-3 sm:px-3",

            "max-sm:mt-23 sm:mt-23 md:mt-13 lg:mt-20 xl:mt-50",

            "max-sm:gap-y-4 md:gap-x-7"
        )}>
            {/* Visi-Misi + Icon*/}
            <div className="max-sm:row-start-1 sm:row-start-1 max-sm:px-5 sm:px-5 md:flex md:items-center md:justify-center md:mb-8 md:col-start-1">
                 <div className="grid max-md:grid-rows-[auto_auto_auto] max-md:grid-flow-row md:w-full">
                    <div className="flex flex-col items-center">
                    <span className="md:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-full w-15 scale-110" viewBox="0 6 24 12">
                        <path d="M1 18q-.425 0-.712-.288T0 17v-.575q0-1.075 1.1-1.75T4 14q.325 0 .625.013t.575.062q-.35.525-.525 1.1t-.175 1.2V18zm6 0q-.425 0-.712-.288T6 17v-.625q0-.8.438-1.463t1.237-1.162T9.588 13T12 12.75q1.325 0 2.438.25t1.912.75t1.225 1.163t.425 1.462V17q0 .425-.287.713T17 18zm12.5 0v-1.625q0-.65-.162-1.225t-.488-1.075q.275-.05.563-.062T20 14q1.8 0 2.9.663t1.1 1.762V17q0 .425-.288.713T23 18zM4 13q-.825 0-1.412-.587T2 11q0-.85.588-1.425T4 9q.85 0 1.425.575T6 11q0 .825-.575 1.413T4 13m16 0q-.825 0-1.412-.587T18 11q0-.85.588-1.425T20 9q.85 0 1.425.575T22 11q0 .825-.575 1.413T20 13m-8-1q-1.25 0-2.125-.875T9 9q0-1.275.875-2.137T12 6q1.275 0 2.138.863T15 9q0 1.25-.862 2.125T12 12"/></svg>
                    </span>
                    <h1 className="md:hidden text-3xl font-bold py-1.5 lg:text-5xl xl:text-6xl">Visi & Misi</h1>
                    <h1 className="max-md:hidden md:text-[70px] lg:text-[90px] xl:text-[120px] font-bold">VISI <br />MISI</h1>
                    <span className="md:hidden h-1 w-full md:w-[90%] bg-black"></span>
                    </div>
                 </div>
            </div>
            {/* Visi-Misi + Icon*/}

            <div className="max-md:hidden md:col-start-2">
                <span className="block h-full w-3 bg-orange-700"></span>
            </div>

            {/* Visi */}
            <div className="md:grid md:grid-rows-[auto_auto] md:grid-cols-1 md:gap-y-4 md:col-start-3 md:w-[80%] md:h-full md:mx-auto">
            <div className={cn(
                "max-sm:row-start-2 sm:row-start-2 md:row-start-1",
                "bg-gray-300",
                "max-sm:mt-4"
            )}>
                <div className="grid max-sm:grid-cols-[30%_auto] sm:grid-cols-[auto_auto] md:grid-rows-[auto_auto]">
                    <div className="max-sm:col-start-1 sm:col-start-1 md:row-start-1 flex items-center justify-center">
                        <div className="bg-orange-600 h-[75%] w-auto md:h-12 xl:h-18 md:w-[60%] flex items-center justify-center">
                            <h1 className="rotate-90 text-4xl font-bold md:rotate-0 xl:text-5xl">VISI</h1>
                        </div>
                    </div>
                    <div className="flex items-start mt-3 md:row-start-2">
                        <p className="text-lg p-3 md:text-xl xl:text-2xl">
                            Menjadi perusahaan penyedia produk ayam beku yang terpercaya, berkualitas tinggi,
                            dan berstandar internasional untuk memenuhi kebutuhan pasar lokal dan global.
                        </p>
                    </div>
                </div>

            </div>
            {/* Visi */}

            {/* Misi*/}
            <div className={cn(
                "max-sm:row-start-3 max-md:mt-6 sm:row-start-3 md:row-start-2",
                "bg-gray-300"
            )}>
                <div className="grid max-sm:grid-cols-[auto_30%] sm:grid-cols-[auto_auto] md:gap-x-3 md:grid-rows-[auto_auto]">
                    <div className="max-sm:col-start-1 sm:col-start-1 md:row-start-2">
                        <p className="text-md pl-4 py-5 xl:text-2xl">
                            Menjaga keberlanjutan rantai pasok melalui kemitraan antar pabrik lokal dan 
                            penggunaan tekonologi modern dalam produksi dan penyimpanan.
                            <br /><br />
                            Menjual produk ayam beku yang higienis, bergizi, dan halal melalui proses produksi
                            yang sesuai dengan standar keamanan pangan (HACCP), ISO, dan sertifikasi halal.
                        </p>
                    </div>
                    <div className="max-sm:col-start-2 sm:col-start-2 flex items-center justify-center md:row-start-1 md:col-span-2">
                        <div className="bg-orange-600 h-[80%] w-auto md:h-12 md:w-[60%] xl:h-18 flex items-center justify-center">
                            <h1 className="text-4xl font-bold rotate-90 md:rotate-0 xl:text-5xl">MISI</h1>
                        </div>
                    </div>
                </div>
            </div>
            </div>


        </div>
    );
}