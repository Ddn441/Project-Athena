import HomeHeader from "./Home_header.jsx";
import Home_body from "./Home_body.jsx";
import Home2 from "./Home_body_2.jsx";
import VisiMisi from "./Home_body_3.jsx";
import Partner from "./Home_MitraPenjual.jsx";
import Footer from "./Footer.jsx";

export default function Home () {
    return (
        <div>
            <HomeHeader />
            <Home_body />
            <Home2 />
            <VisiMisi />
            <Partner />
            <Footer />
        </div>
    )
}