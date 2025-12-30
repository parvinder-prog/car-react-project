import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import Master from './Layout/User/Master'
import Home from './Layout/User/User/Home'
import About from './Layout/User/User/About'
import Contact from './Layout/User/User/Contact'
import Car from './Layout/User/User/Car'
import Details from './Layout/User/User/Details'
import { ToastContainer } from 'react-toastify'
import Register from './Layout/User/User/Register'
import Login from './Layout/User/User/Login'
import AdminLogin from './AdminLogin'
import AdminMaster from './Layout/Admin/AdminMaster'
import Dashboard from './Admin/Dashboard'
import AddVehicle from './Admin/AddVehicle'
import ManageVehicle from './Admin/ManageVehicle'
import ViewBooking from './Admin/ViewBooking'
import Booking from './Layout/User/User/Booking';
import ManageQueries from './Admin/ManageQueries';
import UpdateVehicle from './Admin/UpdateVehicle';
import ViewVehicle from './Layout/User/User/ViewVehicle';
import TrackBooking from './Layout/User/User/TrackBooking';


function App() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-in-out",
      once: true,       // animation runs only once
      offset: 60,
    });
  }, []);

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Master />}>
            <Route path='/' element={<Home />} />
            <Route path='/about' element={<About />} />
            <Route path='/register' element={<Register />} />
            <Route path='/viewVehicle' element={<ViewVehicle />} />
            <Route path='/login' element={<Login />} />
            <Route path='/adminlogin' element={<AdminLogin />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='/car' element={<Car />} />
            <Route path='/details' element={<Details />} />
            <Route path='/booking/:id' element={<Booking />} />
            <Route path='/trackBooking' element={<TrackBooking />} />
          </Route>
          <Route path='/admin' element={<AdminMaster />}>
            <Route path='/admin' element={<Dashboard />} />
            <Route path='/admin/addVehicle' element={<AddVehicle />} />
            <Route path='/admin/adminManage' element={<ManageVehicle />} />
            <Route path='/admin/manageQueries' element={<ManageQueries />} />
            <Route path='/admin/updateVehicle/:id' element={<UpdateVehicle />} />
            <Route path='/admin/viewBooking/' element={< ViewBooking />} />
          </Route>

        </Routes>
      </BrowserRouter>

      <ToastContainer autoClose={3000} />

    </>
  )
}

export default App
