import { cn } from "@TailwindMerge";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const partnerName = [
    { id: 1, name: "Mitra Toko Malata" },
    { id: 2, name: "Mitra Toko Adi Saputra" },
    { id: 3, name: "Mitra Toko Hanum" },
    { id: 4, name: "Mitra Toko Nabil" },
    { id: 5, name: "Mitra Toko Rafi" },
    { id: 6, name: "Mitra Toko Ikhsan" },
    { id: 7, name: "Mitra Toko Udin" },
    { id: 8, name: "Mitra Toko Ida "},
    { id: 9, name: "Mitra Toko Mustamar" },
    { id: 10, name: "Mitra Toko Marfudin" },
    { id: 11, name: "Mitra Toko Koko Andi" },
    { id: 12, name: "Mitra Toko Sudarsono" },
    { id: 13, name: "Mitra Toko Huda" },
    { id: 14, name: "Mitra Toko Sido Mumbul" },
    { id: 15, name: "Mitra Toko Boga" },
    { id: 16, name: "Mitra Toko Ali" },
    { id: 17, name: "Mitra Toko Miami" },
    { id: 18, name: "Mitra Toko Wijaya" },
    { id: 19, name: "Mitra Toko Mahmud" }
];

const row = [
    {row: 1, speed: 3500, reverse: false},
    {row: 2, speed: 3500, reverse: true},
    {row: 3, speed: 3500, reverse: false}
];

const chunkSize = Math.ceil(partnerName.length / row.length); // chunkSize = 7

const chunk = row.map((_, index) => 
    partnerName.slice(index * chunkSize, (index + 1) * chunkSize)
);

export default function Partner() {
    return (
        <section>
            <div className={cn(
                "grid",

                //Untuk Mobile atau Ponsel
                "max-md:grid-cols-1 max-md:grid-rows-[auto_auto]",
                "max-md:px-3 max-md:mt-8",

                //Untuk Tablet dan Desktop
                "md:grid-cols-[auto_auto] md:grid-rows-1",

                "md:mt-10 md:p-5"
            )}>
                <div className="max-md:row-start-1 md:col-start-1">
                    <div className={cn(
                        "bg-blue-400",

                        //Untuk mobile/ponsel
                        "max-md:row-start-1 max-md:rounded-t-3xl",

                        // Untuk Tablet dan desktop
                        "md:w-80 md:h-60 md:rounded-tl-3xl md:rounded-bl-3xl"
                    )}>
                        <div className="grid grid-rows-[auto_auto] grid-flow-col p-5 gap-y-4">
                            <h1 className="max-md:text-4xl md:text-5xl font-bold">Bermitra dengan UMKM</h1>
                            <p>Kami memberdayakan UMKM, mendukung mereka dan memastikan produk kami dapat dijangkau masyarakat luas</p>
                        </div>
                    </div>
                </div>
                <div className="max-md:row-start-2 md:col-start-2">
                    {row.map((item, index) => (
                        <Swiper
                            key={index}
                            modules={[Autoplay]}
                            speed={item.speed}
                            slidesPerView={3}
                            spaceBetween={35}
                            loop
                            allowTouchMove={false}
                            autoplay={{
                                delay: 0,
                                disableOnInteraction: false,
                                reverseDirection: item.reverse
                            }}>
                                <div key={index}>
                                    {chunk[index].map((partner) => (
                                        <SwiperSlide key={partner.id}>
                                            <h2>{partner.name}</h2>
                                        </SwiperSlide>
                                    ))}
                        </div>
                        </Swiper>

                    ))}
                </div>
            </div>
        </section>
    );
}