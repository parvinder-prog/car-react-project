import Aos from "aos";
import { Link, useNavigate } from "react-router-dom";
import "aos/dist/aos.css";
import { useEffect, useState } from "react";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { toast } from "react-toastify";

export default function Header() {

  useEffect(() => {
    Aos.init({
      duration: 800,
      easing: "ease-in-out",
      once: true,
      offset: 60,
    });
  }, []); // for animations


  const [user, setUser] = useState(null);
  const auth = getAuth();
  const nav = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, [auth]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast.success("Logged out successfully");
      nav('/'); // redirect to the home page after logout
      setUser(null); // clear the user state after logout
    }
    catch (error) {
      console.log("Error signing out: ", error);
    }
  };

  return (
    <>
      {/* Topbar Start */}
      <div
        className="container-fluid bg-dark py-3 px-lg-5 d-none d-lg-block"
        data-aos="fade-down"
      >
        <div className="row">
          <div className="col-md-6 text-center text-lg-left mb-2 mb-lg-0">
            <div className="d-inline-flex align-items-center">
              <Link to="#" className="text-body pr-3">
                <i className="fa fa-phone-alt mr-2" />
                +012 345 6789
              </Link>
              <span className="text-body">|</span>
              <Link to="#" className="text-body px-3">
                <i className="fa fa-envelope mr-2" />
                info@example.com
              </Link>
            </div>
          </div>

          <div className="col-md-6 text-center text-lg-right">
            <div className="d-inline-flex align-items-center">
              <Link to="#" className="text-body px-3">
                <i className="fab fa-facebook-f" />
              </Link>
              <Link to="#" className="text-body px-3">
                <i className="fab fa-twitter" />
              </Link>
              <Link to="#" className="text-body px-3">
                <i className="fab fa-linkedin-in" />
              </Link>
              <Link to="#" className="text-body px-3">
                <i className="fab fa-instagram" />
              </Link>
              <Link to="#" className="text-body pl-3">
                <i className="fab fa-youtube" />
              </Link>
            </div>
          </div>
        </div>
      </div>
      {/* Topbar End */}

      {/* Navbar Start */}
      <div className="container-fluid position-relative nav-bar p-0" data-aos="fade-down">
        <div className="position-relative px-lg-5" style={{ zIndex: 1050 }}>
          <nav className="navbar navbar-expand-lg bg-secondary navbar-dark py-3 py-lg-0 pl-3 pl-lg-5">

            {/* Logo */}
            <Link to="/" className="navbar-brand" data-aos="fade-right">
              <h1 className="text-uppercase text-primary fs-sm-">Royal Cars</h1>
            </Link>

            {/* Toggle */}
            <button
              type="button"
              className="navbar-toggler"
              data-toggle="collapse"
              data-target="#navbarCollapse">
              <span className="navbar-toggler-icon" />
            </button>

            {/* Nav links */}
            <div
              className="collapse navbar-collapse justify-content-between px-3"
              id="navbarCollapse"
              data-aos="fade-left"
            >
              <div className="navbar-nav ml-auto py-0">
                <Link to="/" className="nav-item nav-link active">
                  Home
                </Link>

                <Link to="/about" className="nav-item nav-link">
                  About
                </Link>

                <Link to="/viewVehicle" className="nav-item nav-link">
                  Vehicles
                </Link>

                <Link to="/contact" className="nav-item nav-link">
                  Contact
                </Link>

                {
                  user ? (
                    <>
                      <Link to="/trackBooking" className="nav-item nav-link">
                        Bookings
                      </Link>

                      <button
                        onClick={handleLogout}
                        className="nav-item nav-link btn btn-link"
                        style={{ color: 'inherit', textDecoration: 'none' }}
                      >
                        Logout
                      </button>
                    </>
                  ) : (
                    <>
                      <Link to="/register" className="nav-item nav-link">
                        Register
                      </Link>

                      {/* Login Dropdown */}

                      <Link to={"/adminlogin"} className="nav-item nav-link">
                        Admin login
                      </Link>
                      <Link to={"/login"} className="nav-item nav-link">
                        User login
                      </Link>
                    </>
                  )
                }

              </div>
            </div>
          </nav>
        </div>
      </div>
      {/* Navbar End */}
    </>
  );
}
