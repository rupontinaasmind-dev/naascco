import DeliveryChargeCalculator from "../../component/user-side/DeliveryChargeCalculator";
import Footer from "../../component/user-side/common/Footer";
import Header from "../../component/user-side/common/Header";
import SimpleTransparentPricing from "../../component/user-side/SimpleTransparentPricing";

export default function UserPricing() {
    return (
        <div className="bg-[#F7F7F7]">
            <Header />
            <main>
                <SimpleTransparentPricing />
                <DeliveryChargeCalculator />
            </main>
            <Footer />
        </div>
    );
}