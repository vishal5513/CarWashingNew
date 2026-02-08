import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Login from "./components/Login";
import Register from "./components/Register";
import CheckPincode from "./components/CheckPincode";
import Booking from "./components/Booking";
import Summary from "./components/Summary";
import Payment from "./components/Payment";
import Receipt from "./components/Receipt";
import MyBookings from "./components/MyBookings";
import Reviews from "./components/Reviews";
import PreDetail from "./components/PreDetail";
import Contact from "./components/Contact";

function App() {
  return (
    <BrowserRouter>
     <Navbar />   {/* ✅ Navbar EVERY PAGE */}
      <Routes>
        {/* ✅ Home page FIRST */}
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />

        {/* Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Booking flow */}
        <Route path="/check-pincode" element={<CheckPincode />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/summary" element={<Summary />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/receipt" element={<Receipt />} />


        {/* User */}
        <Route path="/my-bookings" element={<MyBookings />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/pre-detail" element={<PreDetail />} />
        <Route path="/contact" element={<Contact />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
