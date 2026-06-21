import Cities from "../../component/user-side/Cities";
import Footer from "../../component/user-side/common/Footer";
import Header from "../../component/user-side/common/Header";
import DeliveryTimeChargesTable from "../../component/user-side/DeliveryTimeChargesTable";
import Map from "../../component/user-side/Map";

export default function GetInTouch() {
    return (
        <>
            <Header />
            <Cities />
            <Map />
            <DeliveryTimeChargesTable />
            <Footer />
        </>
    );
}