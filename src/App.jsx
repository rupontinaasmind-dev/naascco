import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AddFund from './pages/admin-panel/AddFund';
import ChangePass from './pages/admin-panel/ChangePass';
import Consignment from './pages/admin-panel/Consignment';
import CreateParcel from './pages/admin-panel/CreateParcel';
import Dashboard from './pages/admin-panel/Dashboard';
import LoginHistory from './pages/admin-panel/LoginHistory';
import MobileBanking from './pages/admin-panel/MobileBanking';
import Moderator from './pages/admin-panel/Moderator';
import MyOrder from './pages/admin-panel/MyOrder';
import MyOrderCancel from './pages/admin-panel/MyOrderCancel';
import MyOrderDelivered from './pages/admin-panel/MyOrderDelivered';
import Notification from './pages/admin-panel/Notification';
import PaymentDetails from './pages/admin-panel/PaymentDetails';
import PickupRequest from './pages/admin-panel/PickupRequest';
import PickupRequest2 from './pages/admin-panel/PickupRequest2';
import Pricing from './pages/admin-panel/Pricing';
import ReturnRequest from './pages/admin-panel/ReturnRequest';
import Settings from './pages/admin-panel/Settings';
import TrackParcel from './pages/admin-panel/TrackParcel';
import TwoFactorAuth from './pages/admin-panel/TwoFactorAuth';
import Home from './pages/user-side/home';
import CreateMerchant from './pages/user-side/CreateMerchant';
import DeliveryRider from './pages/user-side/DeliveryRider';
import GetInTouch from './pages/user-side/GetInTouch';
import UserPricing from './pages/user-side/UserPricing';
import Tracking from './pages/user-side/Tracking';
import Contact from './pages/user-side/Contact';
import BlogResources from './pages/user-side/BlogResources';
import Feature from './pages/user-side/Feature';



function App() {
  return (
    <Router>
      <Routes>
        {/* User's Side Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/createmerchant" element={<CreateMerchant />} />
        <Route path="/deliveryrider" element={<DeliveryRider />} />
        <Route path="/getintouch" element={<GetInTouch />} />
        <Route path="/userpricing" element={<UserPricing />} />
        <Route path="/tracking" element={<Tracking />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blog" element={<BlogResources />} />
        <Route path="/feature" element={<Feature />} />


        {/* Admin Panel Routes */}
        <Route path="/addfund" element={<AddFund />} />
        <Route path="/changepass" element={<ChangePass />} />
        <Route path="/consignment" element={<Consignment />} />
        <Route path="/createparcel" element={<CreateParcel />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/loginhistory" element={<LoginHistory />} />
        <Route path="/mobilebanking" element={<MobileBanking />} />
        <Route path="/moderator" element={<Moderator />} />
        <Route path="/myorder" element={<MyOrder />} />
        <Route path="/myordercancel" element={<MyOrderCancel />} />
        <Route path="/myorderdelivered" element={<MyOrderDelivered />} />
        <Route path="/notification" element={<Notification />} />
        <Route path="/paymentdetails" element={<PaymentDetails />} />
        <Route path="/pickuprequest" element={<PickupRequest />} />
        <Route path="/pickuprequest2" element={<PickupRequest2 />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/returnrequest" element={<ReturnRequest />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/trackparcel" element={<TrackParcel />} />
        <Route path="/twofactorauth" element={<TwoFactorAuth />} />
      </Routes>
    </Router>
  );
}

export default App;
