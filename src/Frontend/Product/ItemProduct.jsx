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
      {/* Grid Utama Kartu Produk */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {componentProduct.map((card, index) => (
          <div
            key={card.id || index}
            onClick={() => setSelectedProduct(card)}
            className={cn(
              // 1. Styling Border, Background, & Efek Hover Kartu
              "border border-gray-400 bg-white cursor-pointer overflow-hidden transition-all duration-300 ease-in-out hover:scale-[1.03] hover:shadow-xl",
              
              // 2. Custom Rounded: Atas Besar (3xl), Bawah Kecil-Sedang (md)
              "rounded-t-3xl rounded-b-3xl",
              
              // 3. Responsive Layout: Mobile = Gambar Kiri (Row) | Desktop = Gambar Atas (Col)
              "flex flex-row md:flex-col"
            )}
          >
            {/* ATUR GAMBAR*/}
            <div className="w-2/5 md:w-full h-32 md:h-48 shrink-0 bg-gray-300"> {/* Atur Tinggi */}
              <img
                src={card.image}
                alt={card.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* TEKS: Padding internal */}
            <div className="w-3/5 md:w-full p-3 md:p-4 flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-base md:text-lg text-gray-900 line-clamp-1">
                  {card.name}
                </h3>
                <p className="text-sm text-gray-800 mt-1 line-clamp-2 md:line-clamp-3">
                  {card.desc}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* FLOATING CARD MODAL (Animasi Framer Motion) */}
      <AnimatePresence>
        {selectedProduct && (
          /* Background Backdrop Overlay (Fade In / Fade Out) */
          <motion.div
            key="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.50, ease: "easeInOut" }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
            onClick={() => setSelectedProduct(null)}
          >
            {/* Pop-up Card Content (Fade + Scale + Slide Vertikal) */}
            <motion.div
              key="modal-card"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl relative border border-gray-200"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Tombol Close (X) */}
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-3 right-3 bg-black/50 hover:bg-black/80 text-white rounded-full w-8 h-8 flex items-center justify-center z-10 transition-colors"
              >
                ✕
              </button>

              {/* Gambar Pop-up */}
              <div className="w-full h-56 bg-gray-200">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Detail Teks Lengkap */}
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