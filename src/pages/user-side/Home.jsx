import Header from "../../component/user-side/common/Header";
import Footer from "../../component/user-side/common/Footer";
import CallToAction from "../../component/user-side/CallToAction";
import Merchant from "../../component/user-side/Merchant";
import Feature from "../../component/user-side/Feature";
import Steps from "../../component/user-side/Steps";
import About from "../../component/user-side/About";
import Brands from "../../component/user-side/Brands";
import BannerHome from "../../component/user-side/BannerHome";



export default function Home() {
    return (
        <div>
            <main>
                <BannerHome />
                <Brands />
                <About />
                <Steps />
                <Feature />
                <Merchant />
                <CallToAction />
            </main>
            <Footer />
        </div>
    );
}