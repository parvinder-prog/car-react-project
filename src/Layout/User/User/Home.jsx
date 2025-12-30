
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../../App.css";
import { db } from "../../../Firebase";
import { collection, onSnapshot } from "firebase/firestore";

export default function Home() {

  const [VehicleData, setVehicleData] = useState([])
  const nav = useNavigate()

  useEffect(() => {
    const getData = () => {
      const vehicleCollection = collection(db, "vehicles");

      const unSubscribe = onSnapshot(vehicleCollection, (snapShot) => {
        let vehicles = snapShot.docs.map((el) => ({
          id: el.id,
          ...el.data() // spread operator to get all fields of the document
        }))
        setVehicleData(vehicles)
      })

      return () => unSubscribe();
    }
    getData()
  }, [])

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
      <div className="container-fluid bg-white pt-3 px-lg-5" data-aos="zoom-in">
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

      {/* Carousel Start */}
      <div className="container-fluid p-0" style={{ marginBottom: 90 }} data-aos="zoom-in">
        <div id="header-carousel" className="carousel slide" data-ride="carousel">
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img className="w-100" src="img/carousel-1.jpg" alt="Image" />
              <div className="carousel-caption d-flex flex-column align-items-center justify-content-center">
                <div className="p-3" style={{ maxWidth: 900 }}>
                  <h4 className="text-white text-uppercase mb-md-3">Rent A Car</h4>
                  <h1 className="display-1 text-white mb-md-4">
                    Best Rental Cars In Your Location
                  </h1>
                  <Link href="" className="btn btn-primary py-md-3 px-md-5 mt-2">
                    Reserve Now
                  </Link>
                </div>
              </div>
            </div>
            <div className="carousel-item">
              <img className="w-100" src="img/carousel-2.jpg" alt="Image" />
              <div className="carousel-caption d-flex flex-column align-items-center justify-content-center">
                <div className="p-3" style={{ maxWidth: 900 }}>
                  <h4 className="text-white text-uppercase mb-md-3">Rent A Car</h4>
                  <h1 className="display-1 text-white mb-md-4">
                    Quality Cars with Unlimited Miles
                  </h1>
                  <Link href="" className="btn btn-primary py-md-3 px-md-5 mt-2">
                    Reserve Now
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <Link
            className="carousel-control-prev"
            href="#header-carousel"
            data-slide="prev"
          >
            <div className="btn btn-dark" style={{ width: 45, height: 45 }}>
              <span className="carousel-control-prev-icon mb-n2" />
            </div>
          </Link>
          <Link
            className="carousel-control-next"
            href="#header-carousel"
            data-slide="next"
          >
            <div className="btn btn-dark" style={{ width: 45, height: 45 }}>
              <span className="carousel-control-next-icon mb-n2" />
            </div>
          </Link>
        </div>
      </div>
      {/* Carousel End */}


      {/* About Start */}
      <div className="container-fluid py-5" data-aos="fade-up">
        <div className="container pt-5 pb-3">
          <h1 className="display-1 text-primary text-center">01</h1>
          <h1 className="display-4 text-uppercase text-center mb-5">
            Welcome To <span className="text-primary">Royal Cars</span>
          </h1>
          <div className="row justify-content-center">
            <div className="col-lg-10 text-center">
              <img className="w-75 mb-4" src="img/about.png" alt="" />
              <p>
                Royal Cars is a reliable car rental and vehicle service platform offering
                well-maintained cars for personal, business, and travel needs. We provide
                a wide range of vehicles including hatchbacks, sedans, SUVs, and luxury
                cars to ensure comfort, safety, and affordability for every customer.
                Our mission is to make car booking simple and convenient through an easy
                online platform, flexible rental plans, and transparent pricing. Whether
                you need a car for a day, a weekend, or a long trip, Royal Cars delivers
                a smooth and hassle-free driving experience.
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

      {/* Services Start */}
      <div className="container-fluid py-5" data-aos="zoom-in">
        <div className="container pt-5 pb-3">
          <h1 className="display-1 text-primary text-center">02</h1>
          <h1 className="display-4 text-uppercase text-center mb-5">
            Our Services
          </h1>
          <div className="row">
            <div className="col-lg-4 col-md-6 mb-2">
              <div className="service-item d-flex flex-column justify-content-center px-4 mb-4">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div
                    className="d-flex align-items-center justify-content-center bg-primary ml-n4"
                    style={{ width: 80, height: 80 }}
                  >
                    <i className="fa fa-2x fa-taxi text-secondary" />
                  </div>
                  <h1 className="display-2 text-white mt-n2 m-0">01</h1>
                </div>
                <h4 className="text-uppercase mb-3">Car Rental</h4>
                <p className="m-0">
                  Round-the-clock customer support for bookings, vehicle assistance, and roadside help.
                </p>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 mb-2">
              <div className="service-item active d-flex flex-column justify-content-center px-4 mb-4">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div
                    className="d-flex align-items-center justify-content-center bg-primary ml-n4"
                    style={{ width: 80, height: 80 }}
                  >
                    <i className="fa fa-2x fa-money-check-alt text-secondary" />
                  </div>
                  <h1 className="display-2 text-white mt-n2 m-0">02</h1>
                </div>
                <h4 className="text-uppercase mb-3">Car Financing</h4>
                <p className="m-0">
                  Flexible financing and payment options designed to fit your budget and travel needs.
                </p>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 mb-2">
              <div className="service-item d-flex flex-column justify-content-center px-4 mb-4">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div
                    className="d-flex align-items-center justify-content-center bg-primary ml-n4"
                    style={{ width: 80, height: 80 }}
                  >
                    <i className="fa fa-2x fa-car text-secondary" />
                  </div>
                  <h1 className="display-2 text-white mt-n2 m-0">03</h1>
                </div>
                <h4 className="text-uppercase mb-3">Car Inspection</h4>
                <p className="m-0">
                  Comprehensive vehicle inspection services to ensure your car is in top condition.
                </p>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 mb-2">
              <div className="service-item d-flex flex-column justify-content-center px-4 mb-4">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div
                    className="d-flex align-items-center justify-content-center bg-primary ml-n4"
                    style={{ width: 80, height: 80 }}
                  >
                    <i className="fa fa-2x fa-cogs text-secondary" />
                  </div>
                  <h1 className="display-2 text-white mt-n2 m-0">04</h1>
                </div>
                <h4 className="text-uppercase mb-3">Auto Repairing</h4>
                <p className="m-0">
                  Round-the-clock customer support for bookings, vehicle assistance, and roadside help.
                </p>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 mb-2">
              <div className="service-item d-flex flex-column justify-content-center px-4 mb-4">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div
                    className="d-flex align-items-center justify-content-center bg-primary ml-n4"
                    style={{ width: 80, height: 80 }}
                  >
                    <i className="fa fa-2x fa-spray-can text-secondary" />
                  </div>
                  <h1 className="display-2 text-white mt-n2 m-0">05</h1>
                </div>
                <h4 className="text-uppercase mb-3">Auto Painting</h4>
                <p className="m-0">
                  Professional auto painting services to restore and enhance your vehicle's appearance. 
                </p>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 mb-2">
              <div className="service-item d-flex flex-column justify-content-center px-4 mb-4">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div
                    className="d-flex align-items-center justify-content-center bg-primary ml-n4"
                    style={{ width: 80, height: 80 }}
                  >
                    <i className="fa fa-2x fa-pump-soap text-secondary" />
                  </div>
                  <h1 className="display-2 text-white mt-n2 m-0">06</h1>
                </div>
                <h4 className="text-uppercase mb-3">Auto Cleaning</h4>
                <p className="m-0">
                  Professional auto cleaning services to keep your vehicle spotless and well-maintained.
                </p>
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
              <h1 className="display-1 text-uppercase text-primary mb-4">
                50% OFF
              </h1>
              <h1 className="text-uppercase text-light mb-4">
                Special Offer For New Members
              </h1>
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
          <h1 className="display-1 text-primary text-center">03</h1>
          <h1 className="display-4 text-uppercase text-center mb-5">
            Find Your Car
          </h1>
          <div className="row">
            {VehicleData?.map((el) => (
              <>

                <div className="col-lg-4 col-md-6 mb-2">
                  <div className="rent-item mb-4">
                    <img className="img-fluid mb-4" src={el.imageUrl} alt="" />
                    <h4 className="text-uppercase mb-4">{el.vehicleName}</h4>
                    <div className="d-flex justify-content-center mb-4">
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
                    <Link to={`/booking/${el.id}`} className="btn btn-primary px-3" >
                      Book Now
                    </Link>
                  </div>
                </div>
              </>
            ))}
          </div>
        </div>
      </div>
      {/* Rent A Car End */}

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
                  <Link className="btn btn-primary py-2 px-4" href="">
                    Start Now
                  </Link>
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
                    Looking for Link car?
                  </h3>
                  <p className="mb-4">
                    Looking for a reliable and affordable car rental service?
                  </p>
                  <Link className="btn btn-primary py-2 px-4" href="">
                    Start Now
                  </Link>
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