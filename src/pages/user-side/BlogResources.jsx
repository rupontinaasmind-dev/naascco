import BannerBlog from "../../component/user-side/BannerBlog";
import Footer from "../../component/user-side/common/Footer";
import Faq from "../../component/user-side/Faq";
import LatestBlogNews from "../../component/user-side/LatestBlogNews";

export default function BlogResources() {
    return (
        <>
            <BannerBlog />
            <LatestBlogNews />
            <Faq />
            <Footer />
        </>
    );
}