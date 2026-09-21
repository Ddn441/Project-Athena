import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@TailwindMerge";

const componentProduct = [
  {
    id: 1,
    image: "/product1_ayam_utuh.png", 
    name: "Ayam karkas",
    desc: "Deskripsi, ini adalah ayam karkas segar pilihan terbaik...",
    specs: "Bobot: xx kg\nbentuk: utuh dengan organ"
  },
  {
    id: 2,
    image: "/product2_paha_ayam.png",
    name: "Ayam Parting",
    desc: "Parting ayam yang terdiri atas organ dalam dan paha berikut sayap dan lainnya",
    specs: "Bobot: variasi\nbentuk: bervariasi"
  },
  {
    id: 3,
    image: "/product3_sayap_ayam.png",
    name: "Kulit ayam",
    desc: "Kulit ayam pilihan, mengandung kolagen dan sangat cocok untuk penyuka rasa umami",
    specs: `Bobot: per 1 kg
    bentuk: bervariasi`
  }
];


export default function ProductCard() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  // useEffect biar laman gak scroll pas user swipe blury
  useEffect(() => {
    document.body.style.overflow = selectedProduct ? "hidden" : ""; 
    // [Tembak DOM TREE dan apabila selectedProd(!null) === hidden]

    return () => {
      document.body.style.overflow = ""; // return mengembalikan nilai awal pasca render DOM TREE
    };
  }, [selectedProduct]); // Tandai selectedProduct barangkali nilainya !null atau null

  return (
    <div className="container mt-12 mx-auto md:px-16">
      <div className="grid max-sm:grid-cols-1 sm:grid-cols-1 md:grid-cols-2 gap-y-14 md:gap-x-10 md:gap-y-10 lg:grid-cols-3">
        {componentProduct.map((card, index) => ( //Index: jaga-jaga kalau array plenger
          
          // CARD : TIDAK DIKLIK
          // Pengaturan kartu 
          <div
            key={card.id || index}
            onClick={() => setSelectedProduct(card)}
            className= {cn(
              "flex flex-col mx-auto", // layout (flex kebawah)
              "h-auto w-[80%] md:w-full", // Ukuran tinggi dan lebar kartu (pas gak diklik)
              "bg-gray-200", // Warna kotak tulisan
              "border border-gray-400", // Warna garis 
              "rounded-t-3xl rounded-b-md", // Lengkungan pojok atas | pojok bawah
              "overflow-hidden cursor-pointer",
              "transition-transform duration-300 md:hover:scale-[1.02] md:hover:shadow-lg active:scale-80"
            )}
          >
            {/* Gambar card */}
            <div className="w-full max-sm:h-61 sm:h-57.5 md:h-62.5 bg-gray-300 shrink-0">
              <img
                src={card.image}
                alt={card.name}
                className="w-full h-full object-cover"
              />
            </div>
            {/* Gambar Card */}

            {/* Pembungkus Caption card */}
            <div className="p-4 flex flex-col gap-1">

              {/* Judul Produk */}
              <h3 className="font-bold text-lg text-gray-900 line-clamp-1">
                {card.name}
              </h3>
              {/* Judul Produk */}

              {/* Dekripsi singkat */}
              <p className="text-sm text-gray-800 line-clamp-2">
                {card.desc}
              </p>
              {/* Dekripsi singkat */}

            </div>
            {/* Pembungkus Caption card */}
          </div>
        ))}
      </div>

      {/* MODAL POP-UP (Framer Motion) */}
      {/* Latar belakang card (blury) */}
      <AnimatePresence>
        {selectedProduct && (
          // Efek blur (Ketika kartu diklik)
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overscroll-none"
            onClick={() => setSelectedProduct(null)} // Tutup kartu ketika user klik area blur = [kembalikan state ke Null]
          >
            
            {/* POPUP > MAIN CARD */}
            {/*CARD: Ketika diklik, mengatur tinggi dan lebar*/}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="bg-white rounded-t-[29px] md:rounded-t-[60px] rounded-b-md w-[70%] h-[60%] md:w-[70%] md:h-[50%] lg:w-137.5 lg:h-142.5 shadow-2xl overflow-hidden relative"
              onClick={(e) => e.stopPropagation()} 
              // Card tidak menutup ketika diklik = [cegah even melebar ke parent dengan setPropagation()]
            >
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute right-3.5 top-3.5 md:top-5 md:right-6.75 bg-black/40 hover:bg-black/70 text-white rounded-full w-8 h-8 flex items-center justify-center z-10 transition-colors"
              >
                ✕
              </button>


              {/* Gambar modal  */}
              <div className="h-full overflow-y-auto">
              <div className="w-full h-47.5 md:h-92.5 bg-gray-200"> 
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Gambar modal */}
              

              {/* Tulisan judul produk */}
              <div className="p-6">
                <h2 className="text-xl font-bold text-gray-900 whitespace-pre-line">
                  {selectedProduct.name}
                </h2>
              {/* Tulisan judul produk */}


                {/* Tulisan dekripsi (modal) */}
                <p className="text-gray-600 mt-2 text-sm leading-relaxed whitespace-pre-line">
                  {selectedProduct.desc}
                </p>
                {/* Tulisan dekripsi (modal) */}


                {selectedProduct.specs && (
                  <div className="mt-4 p-3 bg-gray-50 rounded-xl border border-gray-100">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                      Spesifikasi
                    </p>
                    <p className="text-sm text-gray-800 mt-1 whitespace-pre-line">
                      {selectedProduct.specs}
                    </p>
                  </div>
                  
                )}
                </div>
              </div>
            </motion.div>  {/*Container card (popup) */}
          </motion.div> // Container background blur
        )}
      </AnimatePresence>
    </div>
  );
}