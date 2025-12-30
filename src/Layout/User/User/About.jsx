import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";


export default function About() {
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
      {/* Search Start */}
      <div className="container-fluid bg-white pt-3 px-lg-5" data-aos="fade-down">
        <div className="row mx-n2">
          <div className="col-xl-2 col-lg-4 col-md-6 px-2">
            <select className="custom-select px-4 mb-3" style={{ height: 50 }}>
              <option selected="">Pickup Location</option>
              <option value={1}>Location 1</option>
              <option value={2}>Location 2</option>
              <option value={3}>Location 3</option>
            </select>
          </div>
          <div className="col-xl-2 col-lg-4 col-md-6 px-2">
            <select className="custom-select px-4 mb-3" style={{ height: 50 }}>
              <option selected="">Drop Location</option>
              <option value={1}>Location 1</option>
              <option value={2}>Location 2</option>
              <option value={3}>Location 3</option>
            </select>
          </div>
          <div className="col-xl-2 col-lg-4 col-md-6 px-2">
            <div className="date mb-3" id="date" data-target-input="nearest">
              <input
                type="text"
                className="form-control p-4 datetimepicker-input"
                placeholder="Pickup Date"
                data-target="#date"
                data-toggle="datetimepicker"
              />
            </div>
          </div>
          <div className="col-xl-2 col-lg-4 col-md-6 px-2">
            <div className="time mb-3" id="time" data-target-input="nearest">
              <input
                type="text"
                className="form-control p-4 datetimepicker-input"
                placeholder="Pickup Time"
                data-target="#time"
                data-toggle="datetimepicker"
              />
            </div>
          </div>
          <div className="col-xl-2 col-lg-4 col-md-6 px-2">
            <select className="custom-select px-4 mb-3" style={{ height: 50 }}>
              <option selected="">Select A Car</option>
              <option value={1}>Car 1</option>
              <option value={2}>Car 1</option>
              <option value={3}>Car 1</option>
            </select>
          </div>
          <div className="col-xl-2 col-lg-4 col-md-6 px-2">
            <button
              className="btn btn-primary btn-block mb-3"
              type="submit"
              style={{ height: 50 }}
            >
              Search
            </button>
          </div>
        </div>
      </div>
      {/* Search End */}

      {/* Page Header Start */}
      <div className="container-fluid page-header" data-aos="fade-up">
        <h1 className="display-3 text-uppercase text-white mb-3">About</h1>
        <div className="d-inline-flex text-white">
          <h6 className="text-uppercase m-0">
            <a className="text-white" href="">
              Home
            </a>
          </h6>
          <h6 className="text-body m-0 px-3">/</h6>
          <h6 className="text-uppercase text-body m-0">About</h6>
        </div>
      </div>
      {/* Page Header Start */}

      {/* About Start */}
      <div className="container-fluid py-5" data-aos="fade-up">
        <div className="container pt-5 pb-3">
          <h1 className="display-4 text-uppercase text-center mb-5">
            Welcome To <span className="text-primary">Royal Cars</span>
          </h1>
          <div className="row justify-content-center">
            <div className="col-lg-10 text-center">
              <img className="w-75 mb-4" src="img/about.png" alt="" />
              <p>
                Royal Cars is a premium car rental service focused on providing safe,
                affordable, and comfortable travel solutions for individuals, families,
                and businesses. Since our inception, we have been committed to delivering
                high-quality vehicles and exceptional customer service to make every journey
                smooth and memorable.
              </p>
            </div>
          </div>
          <div className="row mt-3">
            <div className="col-lg-4 mb-2">
              <div
                className="d-flex align-items-center bg-light p-4 mb-4"
                style={{ height: 150 }}
              >
                <div
                  className="d-flex align-items-center justify-content-center flex-shrink-0 bg-primary ml-n4 mr-4"
                  style={{ width: 100, height: 100 }}
                >
                  <i className="fa fa-2x fa-headset text-secondary" />
                </div>
                <h4 className="text-uppercase m-0">24/7 Car Rental Support</h4>
              </div>
            </div>
            <div className="col-lg-4 mb-2">
              <div
                className="d-flex align-items-center bg-secondary p-4 mb-4"
                style={{ height: 150 }}
              >
                <div
                  className="d-flex align-items-center justify-content-center flex-shrink-0 bg-primary ml-n4 mr-4"
                  style={{ width: 100, height: 100 }}
                >
                  <i className="fa fa-2x fa-car text-secondary" />
                </div>
                <h4 className="text-light text-uppercase m-0">
                  Car Reservation Anytime
                </h4>
              </div>
            </div>
            <div className="col-lg-4 mb-2">
              <div
                className="d-flex align-items-center bg-light p-4 mb-4"
                style={{ height: 150 }}
              >
                <div
                  className="d-flex align-items-center justify-content-center flex-shrink-0 bg-primary ml-n4 mr-4"
                  style={{ width: 100, height: 100 }}
                >
                  <i className="fa fa-2x fa-map-marker-alt text-secondary" />
                </div>
                <h4 className="text-uppercase m-0">Lots Of Pickup Locations</h4>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* About End */}

      {/* Banner Start */}
      <div className="container-fluid py-5" data-aos="zoom-in">
        <div className="container py-5">
          <div className="row mx-0">
            <div className="col-lg-6 px-0">
              <div
                className="px-5 bg-secondary d-flex align-items-center justify-content-between"
                style={{ height: 350 }}
              >
                <img
                  className="img-fluid flex-shrink-0 ml-n5 w-50 mr-4"
                  src="img/banner-left.png"
                  alt=""
                />
                <div className="text-right">
                  <h3 className="text-uppercase text-light mb-3">
                    Want to be driver?
                  </h3>
                  <p className="mb-4">
                    Join Royal Cars as a driver and earn with flexible hours & income.
                  </p>
                  <a className="btn btn-primary py-2 px-4" href="">
                    Start Now
                  </a>
                </div>
              </div>
            </div>
            <div className="col-lg-6 px-0">
              <div
                className="px-5 bg-dark d-flex align-items-center justify-content-between"
                style={{ height: 350 }}
              >
                <div className="text-left">
                  <h3 className="text-uppercase text-light mb-3">
                    Looking for a car?
                  </h3>
                  <p className="mb-4">
                    Book a reliable car instantly for comfortable, affordable travel.
                  </p>
                  <a className="btn btn-primary py-2 px-4" href="">
                    Start Now
                  </a>
                </div>
                <img
                  className="img-fluid flex-shrink-0 mr-n5 w-50 ml-4"
                  src="img/banner-right.png"
                  alt=""
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Banner End */}

      {/* Vendor Start */}
      <div className="container-fluid py-5" data-aos="fade-up">
        <div className="container overflow-hidden">
          <div className="vendor-scroll d-flex align-items-center">
            {Array.from({ length: 8 }).map((_, i) => (
              <div className="vendor-box flex-shrink-0" key={i}>
                <img
                  src={`/img/vendor-${i + 1}.png`}
                  alt="vendor"
                  className="img-fluid"
                />
              </div>
            ))}

            {/* duplicate for smooth auto scroll */}
            {Array.from({ length: 8 }).map((_, i) => (
              <div className="vendor-box flex-shrink-0" key={`dup-${i}`}>
                <img
                  src={`/img/vendor-${i + 1}.png`}
                  alt="vendor"
                  className="img-fluid"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Vendor End */}
    </>
  )
}