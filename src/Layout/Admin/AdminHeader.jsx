import Aos from "aos";
import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom"
import { auth } from "../../Firebase";
import { getAuth, signOut } from "firebase/auth";
import { toast } from "react-toastify";


export default function AdminHeader() {
  useEffect(() => {
    Aos.init({
      duration: 800,
      easing: "ease-in-out",
      once: true,       // animation runs only once
      offset: 60,
    });
  }, []); // for animations


  const nav = useNavigate();
  const auth = getAuth();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast.success("Logged out successfully");
      nav('/'); // redirect to the home page after logout
    }
    catch (error) {
      console.log("Error signing out: ", error);
    }
  };

  return (
    <>

      {/* Topbar Start */}
      <div className="container-fluid bg-dark py-3 px-lg-5 d-none d-lg-block">
        <div className="row">
          <div className="col-md-6 text-center text-lg-left mb-2 mb-lg-0">
            <div className="d-inline-flex align-items-center">
              <Link to={""} className="text-body pr-3" >
                <i className="fa fa-phone-alt mr-2" />
                +012 345 6789
              </Link>
              <span className="text-body">|</span>
              <Link className="text-body px-3" to="">
                <i className="fa fa-envelope mr-2" />
                info@example.com
              </Link>
            </div>
          </div>
          <div className="col-md-6 text-center text-lg-right">
            <div className="d-inline-flex align-items-center">
              <Link className="text-body px-3">
                <i className="fab fa-facebook-f" />
              </Link>
              <Link className="text-body px-3" >
                <i className="fab fa-twitter" />
              </Link>
              <Link className="text-body px-3">
                <i className="fab fa-linkedin-in" />
              </Link>
              <Link className="text-body px-3">
                <i className="fab fa-instagram" />
              </Link>
              <Link className="text-body pl-3">
                <i className="fab fa-youtube" />
              </Link>
            </div>
          </div>
        </div>
      </div>
      {/* Topbar End */}

      {/* Navbar Start */}
      <div className="container-fluid position-relative nav-bar p-0" data-aos="fade-down">
        <div className="position-relative px-lg-5" style={{ zIndex: 9 }}>
          <nav className="navbar navbar-expand-lg bg-secondary navbar-dark py-3 py-lg-0 pl-3 pl-lg-5">
            <Link to="" className="navbar-brand">
              <h1 className="text-uppercase text-primary mb-1">Royal Cars</h1>
            </Link>
            <button
              type="button"
              className="navbar-toggler"
              data-toggle="collapse"
              data-target="#navbarCollapse">
              <span className="navbar-toggler-icon" />
            </button>
            <div
              className="collapse navbar-collapse justify-content-between px-3"
              id="navbarCollapse">
              <div className="navbar-nav ml-auto py-0">
                <Link to={"/admin"} className="nav-item nav-link active">
                  Dashboard
                </Link>

                <Link to={"/admin/addVehicle"} className="nav-item nav-link">
                  Add Vehicle
                </Link>

                <Link to={"/admin/viewBooking"} className="nav-item nav-link">
                  View Booking
                </Link>

                {/* Manage vehicles and queries Dropdown */}
                <div className="nav-item dropdown" data-aos="fade-up  ">
                  <Link
                    to="#"
                    className="nav-link dropdown-toggle"
                    data-toggle="dropdown">
                    Manage
                  </Link>

                  <div className="dropdown-menu rounded-0 m-0">
                    <Link to="/admin/adminManage" className="dropdown-item">
                      Manage Vehicles
                    </Link>

                    <Link to="/admin/manageQueries" className="dropdown-item">
                      Manage Queries
                    </Link>
                  </div>
                </div>
              </div>

              <button
                className="btn btn-primary py-2 px-4"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          </nav>
        </div>
      </div>
      {/* Navbar End */}
    </>
  )
}
