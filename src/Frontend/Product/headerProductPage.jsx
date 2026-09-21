export default function HeaderProductPage() {
    return (
        <header className="container mt-7 pt-4 flex justify-center items-center mx-auto">
            <div className="w-[85%] mx-auto rounded-2xl overflow-hidden">
                <div className="max-sm:hidden sm:hidden md:block">
                <img src="/banner-product-desktop.png" alt="Product Banner"
                     className="w-full h-full object-cover scale-90 rounded-2xl"
                     />
                </div>
                <div className="md:hidden">
                    <img src="/banner-for-mobile.png" alt="Banner for mobile"
                        className="w-full h-full object-cover scale-90 rounded-2xl"
                    />
                </div>
                </div>
        </header>
    );
}