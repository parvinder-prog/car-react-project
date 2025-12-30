import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Car() {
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
      {/* Rent A Car Start */}
      <div className="container-fluid py-5" data-aos="fade-down">
        <div className="container pt-5 pb-3">
          <h1 className="display-4 text-uppercase text-center mb-5">
            Find Your Car
          </h1>
          <div className="row">
            <div className="col-lg-4 col-md-6 mb-2">
              <div className="rent-item mb-4">
                <img className="img-fluid mb-4" src="img/car-rent-1.png" alt="" />
                <h4 className="text-uppercase mb-4">Mercedes Benz R3</h4>
                <div className="d-flex justify-content-center mb-4">
                  <div className="px-2">
                    <i className="fa fa-car text-primary mr-1" />
                    <span>2015</span>
                  </div>
                  <div className="px-2 border-left border-right">
                    <i className="fa fa-cogs text-primary mr-1" />
                    <span>AUTO</span>
                  </div>
                  <div className="px-2">
                    <i className="fa fa-road text-primary mr-1" />
                    <span>25K</span>
                  </div>
                </div>
                <a className="btn btn-primary px-3" href="">
                  $99.00/Day
                </a>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 mb-2">
              <div className="rent-item active mb-4">
                <img className="img-fluid mb-4" src="img/car-rent-2.png" alt="" />
                <h4 className="text-uppercase mb-4">Mercedes Benz R3</h4>
                <div className="d-flex justify-content-center mb-4">
                  <div className="px-2">
                    <i className="fa fa-car text-primary mr-1" />
                    <span>2015</span>
                  </div>
                  <div className="px-2 border-left border-right">
                    <i className="fa fa-cogs text-primary mr-1" />
                    <span>AUTO</span>
                  </div>
                  <div className="px-2">
                    <i className="fa fa-road text-primary mr-1" />
                    <span>25K</span>
                  </div>
                </div>
                <a className="btn btn-primary px-3" href="">
                  $99.00/Day
                </a>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 mb-2">
              <div className="rent-item mb-4">
                <img className="img-fluid mb-4" src="img/car-rent-3.png" alt="" />
                <h4 className="text-uppercase mb-4">Mercedes Benz R3</h4>
                <div className="d-flex justify-content-center mb-4">
                  <div className="px-2">
                    <i className="fa fa-car text-primary mr-1" />
                    <span>2015</span>
                  </div>
                  <div className="px-2 border-left border-right">
                    <i className="fa fa-cogs text-primary mr-1" />
                    <span>AUTO</span>
                  </div>
                  <div className="px-2">
                    <i className="fa fa-road text-primary mr-1" />
                    <span>25K</span>
                  </div>
                </div>
                <a className="btn btn-primary px-3" href="">
                  $99.00/Day
                </a>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 mb-2">
              <div className="rent-item mb-4">
                <img className="img-fluid mb-4" src="img/car-rent-4.png" alt="" />
                <h4 className="text-uppercase mb-4">Mercedes Benz R3</h4>
                <div className="d-flex justify-content-center mb-4">
                  <div className="px-2">
                    <i className="fa fa-car text-primary mr-1" />
                    <span>2015</span>
                  </div>
                  <div className="px-2 border-left border-right">
                    <i className="fa fa-cogs text-primary mr-1" />
                    <span>AUTO</span>
                  </div>
                  <div className="px-2">
                    <i className="fa fa-road text-primary mr-1" />
                    <span>25K</span>
                  </div>
                </div>
                <a className="btn btn-primary px-3" href="">
                  $99.00/Day
                </a>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 mb-2">
              <div className="rent-item mb-4">
                <img className="img-fluid mb-4" src="img/car-rent-5.png" alt="" />
                <h4 className="text-uppercase mb-4">Mercedes Benz R3</h4>
                <div className="d-flex justify-content-center mb-4">
                  <div className="px-2">
                    <i className="fa fa-car text-primary mr-1" />
                    <span>2015</span>
                  </div>
                  <div className="px-2 border-left border-right">
                    <i className="fa fa-cogs text-primary mr-1" />
                    <span>AUTO</span>
                  </div>
                  <div className="px-2">
                    <i className="fa fa-road text-primary mr-1" />
                    <span>25K</span>
                  </div>
                </div>
                <a className="btn btn-primary px-3" href="">
                  $99.00/Day
                </a>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 mb-2">
              <div className="rent-item mb-4">
                <img className="img-fluid mb-4" src="img/car-rent-6.png" alt="" />
                <h4 className="text-uppercase mb-4">Mercedes Benz R3</h4>
                <div className="d-flex justify-content-center mb-4">
                  <div className="px-2">
                    <i className="fa fa-car text-primary mr-1" />
                    <span>2015</span>
                  </div>
                  <div className="px-2 border-left border-right">
                    <i className="fa fa-cogs text-primary mr-1" />
                    <span>AUTO</span>
                  </div>
                  <div className="px-2">
                    <i className="fa fa-road text-primary mr-1" />
                    <span>25K</span>
                  </div>
                </div>
                <a className="btn btn-primary px-3" href="">
                  $99.00/Day
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Rent A Car End */}
    </>

  )
}