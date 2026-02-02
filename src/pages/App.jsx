import { BrowserRouter, Route, Routes } from "react-router";
import Landing from "./Landing";
import Register from "./register/Register";
import Dashboard from "./dashboard/Dashboard";
import NotFound from "./NotFound";
import About from "./About";
import Services from "./services";
import Contact from "./Contact";
import { useEffect } from "react";
import AOS from 'aos';
import Login from "./login/Login";
import Profile from "./profile/Profile"

function App() {

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
    })
  },[])

    return (
      <BrowserRouter>
        <Routes>
          <Route index element={<Landing />} />
          <Route path="/about" element={<About />} />
          <Route path="/service" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path='*' element={<NotFound />} />
        </Routes>
      </BrowserRouter>

    )
  }
export default App

