import BannerFeature from "../../component/user-side/BannerFeature";
import Footer from "../../component/user-side/common/Footer";
import FeatureCards from "../../component/user-side/FeatureCards";

export default function Feature() {
    return (
        <div className="bg-[#F7F7F7]">
            <BannerFeature />
            <FeatureCards />
            <Footer />
        </div>
    );
}