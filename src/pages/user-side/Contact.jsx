import BannerContact from "../../component/user-side/BannerContact";
import Footer from "../../component/user-side/common/Footer";
import ContactForm from "../../component/user-side/ContactForm";

export default function Contact() {
    return (
        <div className="bg-[#F7F7F7]">
            <main>
                <BannerContact />
                <ContactForm />
            </main>
            <Footer />
        </div>
    );
}   