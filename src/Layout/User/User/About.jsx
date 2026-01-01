import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Link } from "react-router-dom";

export default function About() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      offset: 60,
    });
  }, []);

  return (
    <>
      {/* SEARCH BAR */}
      <div className="container-fluid pt-3 px-2 px-lg-5 mt-3" data-aos="zoom-in">
        <div className="row justify-content-center g-2">
          <div className="col-12 col-sm-6 col-md-4 col-lg">
            <select className="form-select">
              <option>Pickup Location</option>
              <option>Delhi</option>
              <option>Ludhiana</option>
              <option>Amritsar</option>
            </select>
          </div>

          <div className="col-12 col-sm-6 col-md-4 col-lg">
            <select className="form-select">
              <option>Drop Location</option>
            </select>
          </div>

          <div className="col-12 col-sm-6 col-md-4 col-lg">
            <input
              type="text"
              className="form-control"
              placeholder="Pickup Date & Time"
            />
          </div>

          <div className="col-12 col-sm-6 col-md-4 col-lg">
            <select className="form-select">
              <option>Select A Car</option>
              <option>Mercedes</option>
              <option>BMW</option>
              <option>Audi</option>
              <option>Toyota</option>
            </select>
          </div>

          <div className="col-12 col-md-4 col-lg">
            <button className="btn btn-primary w-100">
              Search
            </button>
          </div>
        </div>
      </div>

      {/* Page Header Start */}
      <div
        className="container-fluid page-header bg-secondary mt-5"
        data-aos="fade-up"
      >
        <div className="container text-center">
          <h1 className="display-4 text-white mb-3">About</h1>
          <div className="d-inline-flex text-white">
            <p className="m-0">
              <Link className="text-white" to="/">
                Home
              </Link>
            </p>
            <i className="fa fa-angle-double-right pt-1 px-3" />
            <p className="m-0">About</p>
          </div>
        </div>
      </div>
      {/* Page Header End */}

      {/* ABOUT SECTION */}
      <div className="container py-5" data-aos="fade-up">
        <div className="text-center">
          <h1 className="display-1 text-primary">01</h1>
          <h2 className="text-uppercase mb-4">
            Welcome To <span className="text-primary">Royal Cars</span>
          </h2>

          <img
            src="/img/about.png"
            alt="About"
            className="img-fluid mb-4 w-100 w-md-75 w-lg-50"
          />

          <p className="px-2 px-md-5">
            Royal Cars is a trusted car rental platform offering well-maintained
            vehicles for personal, business, and travel needs with affordable
            pricing and easy booking.Our mission is to provide reliable and convenient transportation
            solutions that enhance our customers' mobility and travel experiences.
          </p>
        </div>

        <div className="row mt-4 g-3">
          <div className="col-12 col-md-6 col-lg-4">
            <div className="d-flex align-items-center bg-light p-3 h-100">
              <div className="bg-primary text-white d-flex align-items-center justify-content-center me-3 rounded-circle" style={{ width: 60, height: 60 }}>
                <i className="fa fa-headset"></i>
              </div>
              <h6 className="mb-0">24/7 Car Rental Support</h6>
            </div>
          </div>

          <div className="col-12 col-md-6 col-lg-4">
            <div className="d-flex align-items-center bg-secondary text-white p-3 h-100">
              <div className="bg-primary d-flex align-items-center justify-content-center me-3 rounded-circle" style={{ width: 60, height: 60 }}>
                <i className="fa fa-car"></i>
              </div>
              <h6 className="mb-0 text-white">Car Reservation Anytime</h6>
            </div>
          </div>

          <div className="col-12 col-md-6 col-lg-4">
            <div className="d-flex align-items-center bg-light p-3 h-100">
              <div className="bg-primary d-flex align-items-center justify-content-center me-3 rounded-circle" style={{ width: 60, height: 60 }}>
                <i className="fa fa-map-marker-alt"></i>
              </div>
              <h6 className="mb-0">Multiple Pickup Locations</h6>
            </div>
          </div>
        </div>
      </div>

      {/* BANNER SECTION */}
      <div className="container py-5" data-aos="zoom-in">
        <div className="row g-3">
          <div className="col-12 col-lg-6">
            <div className="bg-secondary text-white p-4 d-flex flex-column flex-lg-row align-items-center justify-content-between h-100">
              <img src="/img/banner-left.png" className="img-fluid mb-3 mb-lg-0 w-50" alt="" />
              <div className="text-center text-lg-end">
                <h4 className="text-white">Want to be a Driver?</h4>
                <p>Earn with flexible hours</p>
                <Link className="btn btn-primary">Start Now</Link>
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-6">
            <div className="bg-dark text-white p-4 d-flex flex-column-reverse flex-lg-row align-items-center justify-content-between h-100">
              <div className="text-center text-lg-start mt-3 mt-lg-0">
                <h4 className="text-white">Looking for a Car?</h4>
                <p>Affordable & reliable rentals</p>
                <Link className="btn btn-primary">Start Now</Link>
              </div>
              <img src="/img/banner-right.png" className="img-fluid w-50" alt="" />
            </div>
          </div>
        </div>
      </div>

      {/* Vendor Start */}
      <div className="container-fluid py-5" data-aos="fade-up">
        <div className="container">

          {/* Horizontal scroll wrapper */}
          <div className="d-flex align-items-center gap-5 overflow-auto py-3">

            <div className="flex-shrink-0 text-center">
              <img src="/img/vendor-1.png" className="img-fluid" style={{ width: 90 }} />
            </div>

            <div className="flex-shrink-0 text-center">
              <img src="/img/vendor-2.png" className="img-fluid" style={{ width: 90 }} />
            </div>

            <div className="flex-shrink-0 text-center">
              <img src="/img/vendor-3.png" className="img-fluid" style={{ width: 90 }} />
            </div>

            <div className="flex-shrink-0 text-center">
              <img src="/img/vendor-4.png" className="img-fluid" style={{ width: 90 }} />
            </div>

            <div className="flex-shrink-0 text-center">
              <img src="/img/vendor-5.png" className="img-fluid" style={{ width: 90 }} />
            </div>

            <div className="flex-shrink-0 text-center">
              <img src="/img/vendor-6.png" className="img-fluid" style={{ width: 90 }} />
            </div>

            <div className="flex-shrink-0 text-center">
              <img src="/img/vendor-7.png" className="img-fluid" style={{ width: 90 }} />
            </div>

            <div className="flex-shrink-0 text-center">
              <img src="/img/vendor-8.png" className="img-fluid" style={{ width: 90 }} />
            </div>
            <div className="flex-shrink-0 text-center">
              <img src="/img/vendor-1.png" className="img-fluid" style={{ width: 90 }} />
            </div>

            <div className="flex-shrink-0 text-center">
              <img src="/img/vendor-5.png" className="img-fluid" style={{ width: 90 }} />
            </div>
          </div>

        </div>
      </div>
      {/* Vendor End */}

    </>
  );
}
