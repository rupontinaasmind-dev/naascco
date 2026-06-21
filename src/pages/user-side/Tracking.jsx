import BannerTracking from "../../component/user-side/BannerTracking";
import Footer from "../../component/user-side/common/Footer";
import TrackingIdView from "../../component/user-side/TrackingIdView";

export default function Tracking() {
    return (
        <div className="bg-[#F7F7F7]">
            <main>

                <BannerTracking />
                <TrackingIdView />
            </main>
            <Footer />
        </div>
    );
}