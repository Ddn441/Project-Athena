import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@TailwindMerge";

const componentProduct = [
  {
    id: 1,
    image: "URL_GAMBAR", 
    name: "Ayam karkas",
    desc: "Deskripsi, ini adalah ayam karkas segar pilihan terbaik...",
    specs: "Bobot: xx kg bentuk: utuh dengan organ"
  }
];

export default function ProductCard() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <div className="container mt-12 px-8 md:px-16">
      {/* Grid Kartu Produk (1 kolom mobile, 2 tablet, 3 desktop) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {componentProduct.map((card, index) => (
          <div
            key={card.id || index}
            onClick={() => setSelectedProduct(card)}
            className= {cn(
              "flex flex-col mx-auto",
              "h-auto w-[80%] md:w-full",
              "bg-gray-400",
              "border border-gray-400",
              "rounded-t-3xl rounded-b-md",
              "overflow-hidden cursor-pointer",
              "transition-transform duration-300 hover:scale-[1.02] hover:shadow-lg"
            )}
          >
            {/* 1. Gambar (Atas, tanpa padding) */}
            <div className="w-full h-42.5 md:h-52.5 bg-gray-300 shrink-0">
              <img
                src={card.image}
                alt={card.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* 2 & 3. Judul dan Deskripsi (Bawah, dengan padding) */}
            <div className="p-4 flex flex-col gap-1">
              <h3 className="font-bold text-lg text-gray-900 line-clamp-1">
                {card.name}
              </h3>
              <p className="text-sm text-gray-800 line-clamp-2">
                {card.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL POP-UP (Framer Motion) */}
      {/* Latar belakang card (blury) */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
            onClick={() => setSelectedProduct(null)}
          >
            {/* POPUP > MAIN CARD */}
            {/*CARD: Ketika diklik, mengatur tinggi dan lebar*/}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="bg-white rounded-t-[29px] md:rounded-t-[60px] rounded-b-md w-[70%] h-[60%] md:w-[70%] md:h-[50%] lg:w-137.5 lg:h-142.5 overflow-auto shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute right-3.5 top-3.5 md:top-5 md:right-6.75 bg-black/40 hover:bg-black/70 text-white rounded-full w-8 h-8 flex items-center justify-center z-10 transition-colors"
              >
                ✕
              </button>

              <div className="w-full h-52 bg-gray-200">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6">
                <h2 className="text-xl font-bold text-gray-900">
                  {selectedProduct.name}
                </h2>
                <p className="text-gray-600 mt-2 text-sm leading-relaxed">
                  {selectedProduct.desc}
                </p>

                {selectedProduct.specs && (
                  <div className="mt-4 p-3 bg-gray-50 rounded-xl border border-gray-100">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                      Spesifikasi
                    </p>
                    <p className="text-sm text-gray-800 mt-1">
                      {selectedProduct.specs}
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}