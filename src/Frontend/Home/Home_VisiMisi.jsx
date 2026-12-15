import { useState, useEffect } from "react";
import { cn } from "@TailwindMerge";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFlip, EffectCoverflow } from "swiper/modules";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-flip";
import "swiper/css/effect-coverflow";

const visiMisiContent =[
    {
        id: "Visi",
        "teks": "Menjadi perusahaan penyedia produk ayam beku yang terpercaya, berkualitas tinggi, dan berstandar internasional untuk memenuhi kebutuhan pasar lokal dan global."
    },

    {
        id: "Misi",
        "teks": "Menjaga keberlanjutan rantai pasok melalui kemitraan antar pabrik lokal dan penggunaan tekonologi modern dalam produksi dan penyimpanan.\n\nMenjual produk ayam beku yang higienis, bergizi, dan halal melalui proses produksiyang sesuai dengan standar keamanan pangan (HACCP), ISO, dan sertifikasi halal."
    }
]

export default function VisiMisiNew() {
    const [isDesktop, setIsDesktop] = useState(false);

    useEffect(() => {
        const detectScreen = () => {
            setIsDesktop(window.innerWidth >=768);
        };
        detectScreen();
        window.addEventListener("resize", detectScreen);
        return () => {
            window.removeEventListener("resize", detectScreen);
        };
    }, []);

    return (
        <section>
            <div className={cn(
                "grid",

                //Untuk Mobile atau Ponsel
                "max-md:grid-cols-1 max-md:grid-rows-[auto_auto]",
                "max-md:mt-8 max-md:px-4.5 max-md:mx-4 max-md:pb-8",
                "max-md:gap-y-6",
                "max-md:rounded-t-2xl max-md:rounded-b-md",

                
                //Untuk Tablet dan Desktop
                "md:grid-cols-[380px_1fr] md:grid-rows-1",
                "md:mx-5 md:mt-10 md:py-5 md:px-7",
                "md:rounded-3xl",

                //Warna
                "bg-blue-600"
            )}>

                {/* Desktop > Bagian Kiri */}
                {/* Mobile > Bagian Atas */}
                <div className={cn(
                    
                    //Untuk Mobile atau Ponsel
                    "max-md:row-start-1",
                    "max-md:h-20 max-md:w-full",
                    "max-md:flex max-md:items-center max-md:justify-center",

                    //Untuk Tablet dan Desktop
                    "md:col-start-1"
                )}>
                    <h1 className="max-md:hidden md:text-8xl md:font-semibold md:ml-3">VISI <br /> MISI</h1>
                    <h1 className="md:hidden max-md:text-5xl max-md:font-bold">VISI MISI </h1>

                </div>
                {/* Desktop > Bagian Kiri */}
                {/* Mobile > Bagian Atas */}



                {/* Desktop > Bagian Kanan */}
                {/* Mobile > Bagian Bawah */}
                <div className={cn(
                    //Untuk Mobile atau Ponsel
                    "max-md:row-start-2",

                    //Untuk Tablet dan Desktop
                    "md:col-start-2"
                )}>
                    <div>
                        <Swiper
                            key={isDesktop ? "desktop" : "mobile"}
                            effect={isDesktop ? "coverflow" : "flip"}
                            slidesPerView={isDesktop ? "auto" : 1}
                            centeredSlides={isDesktop}
                            loop={false}
                            speed={2500}
                            coverflowEffect={{
                                rotate: 50,
                                stretch: 0,
                                depth: 100,
                                modifier: 1,
                                slideShadows: true,
                            }}
                            modules={[EffectFlip, EffectCoverflow, Autoplay]}
                            autoplay={{
                                delay: 5000,
                                disableOnInteraction: false,
                                
                            }}
                        >
                            {visiMisiContent.map((item) => (
                                <SwiperSlide key={item.id}>
                                    <article>
                                        <div className={cn(
                                           
                                            //Untuk Mobile atau Ponsel"
                                            "max-md:h-auto max-md:w-full max-md:rounded-3xl",

                                            //Untuk Tablet dan Desktop
                                            "md:h-auto md:w-full md:rounded-3xl",

                                            "bg-blue-800"
                                        )}>
                                            <article className={cn(
                                                "max-md:p-5",
                                                "md:p-6"
                                            )}>
                                                <h1 className={cn(
                                                    "max-md:text-4xl max-md:font-semibold",
                                                    "md:text-6xl md:font-semibold"
                                                )}>{item.id}</h1>
                                                <p className={cn(
                                                    "whitespace-pre-line",
                                                    "max-md:text-xl max-md:py-3",
                                                    "md:text-xl md:py-4"
                                                )}>{item.teks}</p>
                                            </article>
                                        </div>
                                    </article>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>
                </div>
                {/* Desktop > Bagian Kanan */}
                {/* Mobile > Bagian Bawah */}

            </div>
        </section>
    );
}
