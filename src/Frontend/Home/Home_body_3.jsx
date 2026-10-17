import { cn } from "@TailwindMerge";

export default function VisiMisi() {
    return (
        <div className={cn(
            "grid",

            "max-sm:grid-rows-3 max-sm:grid-cols-1",

            "sm:grid-rows-3 sm:grid-cols-1",

            "md:grid-cols-2 md:grid-rows-2",

            "max-sm:px-3 sm:px-3",

            "max-sm:mt-23 sm:mt-23 md:mt-27"
        )}>
            {/* (Grid 1) Judul >> Mobile >>  Visi-Misi + Icon*/}
            <div className="max-sm:row-start-1 sm:row-start-1 px-5 md:hidden">
                 <div className="grid grid-rows-[auto_auto_auto] grid-flow-row">
                    <div className="flex flex-col items-center">
                    <span>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-full w-15 scale-110" viewBox="0 6 24 12">
                        <path d="M1 18q-.425 0-.712-.288T0 17v-.575q0-1.075 1.1-1.75T4 14q.325 0 .625.013t.575.062q-.35.525-.525 1.1t-.175 1.2V18zm6 0q-.425 0-.712-.288T6 17v-.625q0-.8.438-1.463t1.237-1.162T9.588 13T12 12.75q1.325 0 2.438.25t1.912.75t1.225 1.163t.425 1.462V17q0 .425-.287.713T17 18zm12.5 0v-1.625q0-.65-.162-1.225t-.488-1.075q.275-.05.563-.062T20 14q1.8 0 2.9.663t1.1 1.762V17q0 .425-.288.713T23 18zM4 13q-.825 0-1.412-.587T2 11q0-.85.588-1.425T4 9q.85 0 1.425.575T6 11q0 .825-.575 1.413T4 13m16 0q-.825 0-1.412-.587T18 11q0-.85.588-1.425T20 9q.85 0 1.425.575T22 11q0 .825-.575 1.413T20 13m-8-1q-1.25 0-2.125-.875T9 9q0-1.275.875-2.137T12 6q1.275 0 2.138.863T15 9q0 1.25-.862 2.125T12 12"/></svg>
                    </span>
                    <h1 className="text-3xl font-bold py-1.5">Visi dan Misi</h1>
                    <span className="h-1 w-full bg-black"></span>
                    </div>
                 </div>
            </div>
            {/* (Grid 1) Judul >> Mobile >>  Visi-Misi + Icon*/}

            {/* (Grid 2) Visi >> Mobile */}
            <div className={cn(
                "max-sm:row-start-2 sm:row-start-2 md:col-start-1",
                "bg-gray-300",
                "max-sm:mt-4"
            )}>
                <div className="grid max-sm:grid-cols-[auto_auto] sm:grid-cols-[auto_auto]">
                    <div className="max-sm:col-start-1 sm:col-start-1">
                        <span></span>
                    </div>
                </div>

            </div>
            {/* (Grid 2) Visi >> Mobile */}



        </div>
    );
}