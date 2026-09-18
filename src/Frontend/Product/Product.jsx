import HeaderProductPage from "./headerProductPage.jsx";
import AnimateTitle from "./AnimateTitle.jsx"
import ProductCard from "./ItemProduct.jsx";

export default function Product() {
    return (
        <div>
            <HeaderProductPage />
            <AnimateTitle />
            <ProductCard />
        </div>
    );
}