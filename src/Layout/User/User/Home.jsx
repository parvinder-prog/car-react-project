import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../../App.css";
import { db } from "../../../Firebase";
import { collection, onSnapshot } from "firebase/firestore";

export default function Home() {
  const [VehicleData, setVehicleData] = useState([]);
  const nav = useNavigate();

  useEffect(() => {
    const getData = () => {
      const vehicleCollection = collection(db, "vehicles");

      const unSubscribe = onSnapshot(vehicleCollection, (snapShot) => {
        const vehicles = snapShot.docs.map((el) => ({
          id: el.id,
          ...el.data(),
        }));
        setVehicleData(vehicles);
      });

      return () => unSubscribe();
    };
    getData();
  }, []);

  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-in-out",
      once: true,
      offset: 60,
    });
  }, []);

  return (
    <>
      {/* Search Start */}
      <div className="container-fluid pt-3 px-lg-5 mt-2" data-aos="zoom-in">
        <div className="row justify-content-center">
          <div className="col-10 col-md-6 col-lg-2 px-2 mb-2">
            <select className="form-select p-2">
              <option>Pickup Location</option>
              <option>Delhi</option>
              <option>Ludhiana</option>
              <option>Amritsar</option>
            </select>
          </div>
          <div className="col-10 col-md-6 col-lg-2 px-2 mb-2">
            <select className="form-select p-2">
              <option>Drop Location</option>
            </select>
          </div>

          <div className="col-10 col-md-6 col-lg-2 px-2 mb-2">
            <div className="date mb-3" id="date" data-target-input="nearest">
              <input
                type="text"
                className="form-control datetimepicker-input"
                placeholder="Pickup Date & Time"
                data-target="#date"
                data-toggle="datetimepicker"
              />
            </div>
          </div>

          <div className="col-10 col-md-6 col-lg-2 px-2 mb-2">
            <select className="form-select p-2">
              <option>Select A Car</option>
              <option>Merceeds</option>
              <option>BMW</option>
              <option>Audi</option>
              <option>Toyota</option>
            </select>
          </div>

          <div className="col-10 col-md-6 col-lg-2 px-2 mb-2">
            <button className="btn btn-primary w-100 p-2">Search</button>
          </div>
        </div>
      </div>
      {/* Search End */}

      {/* Carousel Start */}
      <div className="container-fluid p-0 mb-5 mt-2" data-aos="zoom-in">
        <div id="header-carousel" className="carousel slide" data-bs-ride="carousel">
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img src="img/carousel-1.jpg" className="d-block w-100" alt="Carousel 1" />
              <div className="carousel-caption d-flex flex-column align-items-center justify-content-center">
                <div className="p-3 text-center" style={{ maxWidth: 900 }}>
                  <h1 className="text-white text-uppercase mb-3">Rent A Car</h1>
                  <h3 className="text-white mb-3 display-6 display-md-1">
                    Best Rental Cars In Your Location
                  </h3>
                  <Link to="" className="btn btn-primary py-2 px-4 mt-2">Reserve Now</Link>
                </div>
              </div>
            </div>
            <div className="carousel-item">
              <img src="img/carousel-2.jpg" className="d-block w-100" alt="Carousel 2" />
              <div className="carousel-caption d-flex flex-column align-items-center justify-content-center">
                <div className="p-3 text-center" style={{ maxWidth: 900 }}>
                  <h4 className="text-white text-uppercase mb-3">Rent A Car</h4>
                  <h1 className="text-white mb-3 display-6 display-md-1">
                    Quality Cars with Unlimited Miles
                  </h1>
                  <Link to="" className="btn btn-primary py-2 px-4 mt-2">Reserve Now</Link>
                </div>
              </div>
            </div>
          </div>
          <button className="carousel-control-prev" type="button" data-bs-target="#header-carousel" data-bs-slide="prev">
            <span className="carousel-control-prev-icon"></span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#header-carousel" data-bs-slide="next">
            <span className="carousel-control-next-icon"></span>
          </button>
        </div>
      </div>
      {/* Carousel End */}

      {/* About Start */}
      <div className="container-fluid py-5" data-aos="fade-up">
        <div className="container text-center pt-5 pb-3">
          <h1 className="display-1 text-primary">01</h1>
          <h1 className="display-4 text-uppercase mb-5">Welcome To <span className="text-primary">Royal Cars</span></h1>
          <img src="img/about.png" className="img-fluid w-75 mb-4" alt="About" />
          <p>
            Royal Cars is a reliable car rental and vehicle service platform offering well-maintained cars for personal, business, and travel needs. We provide a wide range of vehicles including hatchbacks, sedans, SUVs, and luxury cars to ensure comfort, safety, and affordability. Our mission is to make car booking simple and convenient through an easy online platform, flexible rental plans, and transparent pricing.
          </p>

          <div className="row mt-4">
            <div className="col-lg-4 mb-3">
              <div className="d-flex align-items-center p-4 bg-light" style={{ minHeight: 150 }}>
                <div className="bg-primary d-flex align-items-center justify-content-center me-3" style={{ width: 100, height: 100 }}>
                  <i className="fa fa-headset text-secondary fa-2x"></i>
                </div>
                <h4>24/7 Car Rental Support</h4>
              </div>
            </div>
            <div className="col-lg-4 mb-3">
              <div className="d-flex align-items-center p-4 bg-secondary text-light" style={{ minHeight: 150 }}>
                <div className="bg-primary d-flex align-items-center justify-content-center me-3" style={{ width: 100, height: 100 }}>
                  <i className="fa fa-car text-secondary fa-2x"></i>
                </div>
                <h4 className="text-white">Car Reservation Anytime</h4>
              </div>
            </div>
            <div className="col-lg-4 mb-3">
              <div className="d-flex align-items-center p-4 bg-light" style={{ minHeight: 150 }}>
                <div className="bg-primary d-flex align-items-center justify-content-center me-3" style={{ width: 100, height: 100 }}>
                  <i className="fa fa-map-marker-alt text-secondary fa-2x"></i>
                </div>
                <h4>Lots Of Pickup Locations</h4>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* About End */}

      {/* Services Start */}
      <div className="container-fluid py-5" data-aos="zoom-in">
        <div className="container text-center pt-5 pb-3">
          <h1 className="display-1 text-primary">02</h1>
          <h1 className="display-4 text-uppercase mb-5">Our Services</h1>

          {/* Service 1 */}
          <div className="row mb-4">
            <div className="col-lg-4 col-md-6 mb-3">
              <div className="service-item d-flex flex-column justify-content-center px-4 p-3">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div className="d-flex align-items-center justify-content-center bg-primary me-3" style={{ width: 80, height: 80 }}>
                    <i className="fa fa-taxi text-secondary fa-2x"></i>
                  </div>
                  <h1 className="display-2 text-white m-0">01</h1>
                </div>
                <h4 className="text-uppercase mb-3">Car Rental</h4>
                <p>Round-the-clock support</p>
              </div>
            </div>

            <div className="col-lg-4 col-md-6 mb-3">
              <div className="service-item d-flex flex-column justify-content-center px-4 p-3">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div className="d-flex align-items-center justify-content-center bg-primary me-3" style={{ width: 80, height: 80 }}>
                    <i className="fa fa-money-check-alt text-secondary fa-2x"></i>
                  </div>
                  <h1 className="display-2 text-white m-0">02</h1>
                </div>
                <h4 className="text-uppercase mb-3">Car Financing</h4>
                <p>Flexible payment options</p>
              </div>
            </div>

            <div className="col-lg-4 col-md-6 mb-3">
              <div className="service-item d-flex flex-column justify-content-center px-4 p-3">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div className="d-flex align-items-center justify-content-center bg-primary me-3" style={{ width: 80, height: 80 }}>
                    <i className="fa fa-car text-secondary fa-2x"></i>
                  </div>
                  <h1 className="display-2 text-white m-0">03</h1>
                </div>
                <h4 className="text-uppercase mb-3">Car Inspection</h4>
                <p>Ensure top condition</p>
              </div>
            </div>
          </div>

          {/* Service 2 */}
          <div className="row mb-4">
            <div className="col-lg-4 col-md-6 mb-3">
              <div className="service-item d-flex flex-column justify-content-center px-4 p-3">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div className="d-flex align-items-center justify-content-center bg-primary me-3" style={{ width: 80, height: 80 }}>
                    <i className="fa fa-cogs text-secondary fa-2x"></i>
                  </div>
                  <h1 className="display-2 text-white m-0">04</h1>
                </div>
                <h4 className="text-uppercase mb-3">Auto Repairing</h4>
                <p>24/7 assistance</p>
              </div>
            </div>

            <div className="col-lg-4 col-md-6 mb-3">
              <div className="service-item d-flex flex-column justify-content-center px-4 p-3">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div className="d-flex align-items-center justify-content-center bg-primary me-3" style={{ width: 80, height: 80 }}>
                    <i className="fa fa-spray-can text-secondary fa-2x"></i>
                  </div>
                  <h1 className="display-2 text-white m-0">05</h1>
                </div>
                <h4 className="text-uppercase mb-3">Auto Painting</h4>
                <p>Professional painting</p>
              </div>
            </div>

            <div className="col-lg-4 col-md-6 mb-3">
              <div className="service-item d-flex flex-column justify-content-center px-4 p-3">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div className="d-flex align-items-center justify-content-center bg-primary me-3" style={{ width: 80, height: 80 }}>
                    <i className="fa fa-pump-soap text-secondary fa-2x"></i>
                  </div>
                  <h1 className="display-2 text-white m-0">06</h1>
                </div>
                <h4 className="text-uppercase mb-3">Auto Cleaning</h4>
                <p>Keep vehicle spotless</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Services End */}

      {/* Banner Start */}
      <div className="container-fluid py-5" data-aos="zoom-in">
        <div className="container py-5">
          <div className="bg-banner py-5 px-4 text-center">
            <div className="py-5">
              <h1 className="display-1 text-uppercase text-primary mb-4">50% OFF</h1>
              <h1 className="text-uppercase text-light mb-4">Special Offer For New Members</h1>
              <p className="mb-4">Only for Sunday from 1st Jan to 30th Jan 2045</p>
              <Link to="/register" className="btn btn-primary mt-2 py-3 px-5">
                Register Now
              </Link>
            </div>
          </div>
        </div>
      </div>
      {/* Banner End */}

      {/* Rent A Car Start */}
      <div className="container-fluid py-5" data-aos="fade-up" data-aos-duration="700">
        <div className="container pt-5 pb-3">
          <h1 className="display-4 display-md-1 text-primary text-center">03</h1>
          <h1 className="display-6 display-md-4 text-uppercase text-center mb-5">Find Your Car</h1>
          <div className="row">
            {VehicleData?.map((el) => (
              <div key={el.id} className="col-lg-4 col-md-6 mb-3">
                <div className="rent-item mb-4">
                  <img className="img-fluid mb-4" src={el.imageUrl} alt={el.vehicleName} />
                  <h4 className="text-uppercase mb-4">{el.vehicleName}</h4>
                  <div className="d-flex justify-content-center mb-4 flex-wrap">
                    <div className="px-2">
                      <i className="fa fa-car text-primary mr-1" />
                      <span>{el.yearName}</span>
                    </div>
                    <div className="px-2 border-left border-right">
                      <i className="fa fa-cogs text-primary mr-1" />
                      <span>{el.modelName}</span>
                    </div>
                    <div className="px-2">
                      <i className="fa fa-road text-primary mr-1" />
                      <span>{el.colorName}</span>
                    </div>
                  </div>
                  <Link to={`/booking/${el.id}`} className="btn btn-primary px-3">
                    Book Now
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Rent A Car End */}

      {/* Banner Start */}
      <div className="container-fluid py-5" data-aos="zoom-in">
        <div className="container py-5">
          <div className="row mx-0">

            {/* LEFT BANNER */}
            <div className="col-12 col-lg-6 px-0 mb-3 mb-lg-0">
              <div
                className="px-4 px-lg-5 d-flex flex-column flex-lg-row align-items-center justify-content-between bg-secondary"
                style={{ minHeight: 350 }}
              >
                {/* Image */}
                <img
                  className="img-fluid mb-3 mb-lg-0"
                  src="img/banner-left.png"
                  alt="Driver"
                  style={{ maxWidth: "50%" }}
                />

                {/* Content */}
                <div className="text-center text-lg-end">
                  <h3 className="text-uppercase text-light mb-3">
                    Want to be driver?
                  </h3>
                  <p className="text-light mb-4">
                    Join Royal Cars as a driver and earn with flexible hours & income.
                  </p>
                  <Link className="btn btn-primary py-2 px-4" to="">
                    Start Now
                  </Link>
                </div>
              </div>
            </div>

            {/* RIGHT BANNER */}
            <div className="col-12 col-lg-6 px-0">
              <div
                className="px-4 px-lg-5 d-flex flex-column-reverse flex-lg-row align-items-center justify-content-between bg-dark"
                style={{ minHeight: 350 }}
              >
                {/* Content */}
                <div className="text-center text-lg-start mt-3 mt-lg-0">
                  <h3 className="text-uppercase text-light mb-3">
                    Looking for Link car?
                  </h3>
                  <p className="text-light mb-4">
                    Looking for a reliable and affordable car rental service?
                  </p>
                  <Link className="btn btn-primary py-2 px-4" to="">
                    Start Now
                  </Link>
                </div>

                {/* Image */}
                <img
                  className="img-fluid mb-3 mb-lg-0"
                  src="img/banner-right.png"
                  alt="Car"
                  style={{ maxWidth: "50%" }}
                />
              </div>
            </div>

          </div>
        </div>
      </div>
      {/* Banner End */}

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
