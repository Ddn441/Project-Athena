import { cn } from "@TailwindMerge";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const partnerName = [
    { id: 1, name: "Toko Malata" },
    { id: 2, name: "Toko Adi Saputra" },
    { id: 3, name: "Toko Hanum" },
    { id: 4, name: "Toko Nabil" },
    { id: 5, name: "Toko Rafi" },
    { id: 6, name: "Toko Ikhsan" },
    { id: 7, name: "Toko Udin" },
    { id: 8, name: "Toko Ida "},
    { id: 9, name: "Toko Mustamar" },
    { id: 10, name: "Toko Marfudin" },
    { id: 11, name: "Toko Koko Andi" },
    { id: 12, name: "Toko Sudarsono" },
    { id: 13, name: "Toko Huda" },
    { id: 14, name: "Toko Sido Mumbul" },
    { id: 15, name: "Toko Boga" },
    { id: 16, name: "Toko Ali" },
    { id: 17, name: "Toko Miami" },
    { id: 18, name: "Toko Wijaya" },
    { id: 19, name: "Toko Mahmud" }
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
                "max-md:px-3 max-md:mt-8 max-md:gap-y-6",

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
                            <h1 className="max-md:text-4xl md:text-3xl font-bold">Bermitra dengan UMKM</h1>
                            <p>Kami memberdayakan UMKM, mendukung mereka dan memastikan produk kami dapat dijangkau masyarakat luas</p>
                        </div>
                    </div>
                </div>
                <div className="max-md:row-start-2 md:col-start-2 min-w-0 md:space-y-12 space-y-6 lg:space-y-12 md:mx-7 lg:mx-15">
                    {row.map((item, index) => (
                        <Swiper
                            key={index}
                            className="partner-swiper"
                            modules={[Autoplay]}
                            speed={item.speed}
                            slidesPerView={2}
                            breakpoints={{
                                359: {
                                    spaceBetween: 70
                                },
                                768: {
                                    spaceBetween: 35
                                },
                                1025: {
                                    slidesPerView: 4
                                }
                            }}
                            spaceBetween={35}
                            loop={true}
                            allowTouchMove={false}
                            autoplay={{
                                delay: 0,
                                disableOnInteraction: false,
                                reverseDirection: item.reverse
                            }}>
                            {chunk[index].map((partner) => (
                                <SwiperSlide key={partner.id}>
                                    <div className="bg-green-500 flex w-max items-center py-2 px-3 rounded-full">
                                    <div className="grid grid-cols-[auto_auto] gap-x-3">
                                        <div className="col-start-1">
                                            <svg className="text-gray-800" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                                                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 12c.263 0 .524-.06.767-.175a2 2 0 0 0 .65-.491c.186-.21.333-.46.433-.734.1-.274.15-.568.15-.864a2.4 2.4 0 0 0 .586 1.591c.375.422.884.659 1.414.659.53 0 1.04-.237 1.414-.659A2.4 2.4 0 0 0 12 9.736a2.4 2.4 0 0 0 .586 1.591c.375.422.884.659 1.414.659.53 0 1.04-.237 1.414-.659A2.4 2.4 0 0 0 16 9.736c0 .295.052.588.152.861s.248.521.434.73a2 2 0 0 0 .649.488 1.809 1.809 0 0 0 1.53 0 2.03 2.03 0 0 0 .65-.488c.185-.209.332-.457.433-.73.1-.273.152-.566.152-.861 0-.974-1.108-3.85-1.618-5.121A.983.983 0 0 0 17.466 4H6.456a.986.986 0 0 0-.93.645C5.045 5.962 4 8.905 4 9.736c.023.59.241 1.148.611 1.567.37.418.865.667 1.389.697Zm0 0c.328 0 .651-.091.94-.266A2.1 2.1 0 0 0 7.66 11h.681a2.1 2.1 0 0 0 .718.734c.29.175.613.266.942.266.328 0 .651-.091.94-.266.29-.174.537-.427.719-.734h.681a2.1 2.1 0 0 0 .719.734c.289.175.612.266.94.266.329 0 .652-.091.942-.266.29-.174.536-.427.718-.734h.681c.183.307.43.56.719.734.29.174.613.266.941.266a1.819 1.819 0 0 0 1.06-.351M6 12a1.766 1.766 0 0 1-1.163-.476M5 12v7a1 1 0 0 0 1 1h2v-5h3v5h7a1 1 0 0 0 1-1v-7m-5 3v2h2v-2h-2Z"/>
                                            </svg>
                                        </div>
                                        <div className="col-start-2 whitespace-nowrap">
                                            <h2>{partner.name}</h2>
                                        </div>
                                    </div>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>

                    ))}
                </div>
            </div>
        </section>
    );
}