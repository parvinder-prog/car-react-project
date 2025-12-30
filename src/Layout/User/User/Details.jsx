import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Link } from "react-router-dom";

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
            <div className="container-fluid page-header" data-aos="fade-in">
                <h1 className="display-3 text-uppercase text-white mb-3">Car Detail</h1>
                <div className="d-inline-flex text-white">
                    <h6 className="text-uppercase m-0">
                        <Link to="/" className="text-white">Home</Link>
                    </h6>
                    <h6 className="text-body m-0 px-3">/</h6>
                    <h6 className="text-uppercase text-body m-0">Car Detail</h6>
                </div>
            </div>
            {/* Page Header Start */}

            {/* Detail Start */}
            <div className="container-fluid pt-5 mb-5" data-aos="zoom-in">
                <div className="container pt-5">
                    <div className="row">
                        <div className="col-lg-8 mb-5">
                            <h1 className="display-4 text-uppercase mb-5">Mercedes Benz R3</h1>
                            <div className="row mx-n2 mb-3">
                                <div className="col-md-3 col-6 px-2 pb-2">
                                    <img className="img-fluid w-100" src="img/gallery-1.jpg" alt="" />
                                </div>
                                <div className="col-md-3 col-6 px-2 pb-2">
                                    <img className="img-fluid w-100" src="img/gallery-2.jpg" alt="" />
                                </div>
                                <div className="col-md-3 col-6 px-2 pb-2">
                                    <img className="img-fluid w-100" src="img/gallery-3.jpg" alt="" />
                                </div>
                                <div className="col-md-3 col-6 px-2 pb-2">
                                    <img className="img-fluid w-100" src="img/gallery-4.jpg" alt="" />
                                </div>
                            </div>
                            <p>
                                Tempor erat elitr at rebum at at clita aliquyam consetetur. Diam
                                dolor diam ipsum et, tempor voluptua sit consetetur sit. Aliquyam
                                diam amet diam et eos sadipscing labore. Clita erat ipsum et lorem
                                et sit, sed stet no labore lorem sit. Sanctus clita duo justo et
                                tempor consetetur takimata eirmod, dolores takimata consetetur
                                invidunt magna dolores aliquyam dolores dolore. Amet erat amet et
                                magna
                            </p>
                            <div className="row pt-2">
                                <div className="col-md-3 col-6 mb-2">
                                    <i className="fa fa-car text-primary mr-2" />
                                    <span>Model: 2015</span>
                                </div>
                                <div className="col-md-3 col-6 mb-2">
                                    <i className="fa fa-cogs text-primary mr-2" />
                                    <span>Automatic</span>
                                </div>
                                <div className="col-md-3 col-6 mb-2">
                                    <i className="fa fa-road text-primary mr-2" />
                                    <span>20km/liter</span>
                                </div>
                                <div className="col-md-3 col-6 mb-2">
                                    <i className="fa fa-eye text-primary mr-2" />
                                    <span>GPS Navigation</span>
                                </div>
                                <div className="col-md-3 col-6 mb-2">
                                    <i className="fa fa-car text-primary mr-2" />
                                    <span>Model: 2015</span>
                                </div>
                                <div className="col-md-3 col-6 mb-2">
                                    <i className="fa fa-cogs text-primary mr-2" />
                                    <span>Automatic</span>
                                </div>
                                <div className="col-md-3 col-6 mb-2">
                                    <i className="fa fa-road text-primary mr-2" />
                                    <span>20km/liter</span>
                                </div>
                                <div className="col-md-3 col-6 mb-2">
                                    <i className="fa fa-eye text-primary mr-2" />
                                    <span>GPS Navigation</span>
                                </div>
                                <div className="col-md-3 col-6 mb-2">
                                    <i className="fa fa-car text-primary mr-2" />
                                    <span>Model: 2015</span>
                                </div>
                                <div className="col-md-3 col-6 mb-2">
                                    <i className="fa fa-cogs text-primary mr-2" />
                                    <span>Automatic</span>
                                </div>
                                <div className="col-md-3 col-6 mb-2">
                                    <i className="fa fa-road text-primary mr-2" />
                                    <span>20km/liter</span>
                                </div>
                                <div className="col-md-3 col-6 mb-2">
                                    <i className="fa fa-eye text-primary mr-2" />
                                    <span>GPS Navigation</span>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 mb-5">
                            <div className="bg-secondary p-5">
                                <h3 className="text-primary text-center mb-4">
                                    Check Availability
                                </h3>
                                <div className="form-group">
                                    <select className="custom-select px-4" style={{ height: 50 }}>
                                        <option selected="">Pickup Location</option>
                                        <option value={1}>Location 1</option>
                                        <option value={2}>Location 2</option>
                                        <option value={3}>Location 3</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <select className="custom-select px-4" style={{ height: 50 }}>
                                        <option selected="">Drop Location</option>
                                        <option value={1}>Location 1</option>
                                        <option value={2}>Location 2</option>
                                        <option value={3}>Location 3</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <div className="date" id="date1" data-target-input="nearest">
                                        <input
                                            type="text"
                                            className="form-control p-4 datetimepicker-input"
                                            placeholder="Pickup Date"
                                            data-target="#date1"
                                            data-toggle="datetimepicker"
                                        />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <div className="time" id="time1" data-target-input="nearest">
                                        <input
                                            type="text"
                                            className="form-control p-4 datetimepicker-input"
                                            placeholder="Pickup Time"
                                            data-target="#time1"
                                            data-toggle="datetimepicker"
                                        />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <select className="custom-select px-4" style={{ height: 50 }}>
                                        <option selected="">Select Person</option>
                                        <option value={1}>Person 1</option>
                                        <option value={2}>Person 2</option>
                                        <option value={3}>Person 3</option>
                                    </select>
                                </div>
                                <div className="form-group mb-0">
                                    <button
                                        className="btn btn-primary btn-block"
                                        type="submit"
                                        style={{ height: 50 }}
                                    >
                                        Check Now
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Detail End */}

            {/* Related Cars Start */}
            <div className="container-fluid pb-5 mt-5" data-aos="fade-up">
                <div className="container pb-5">
                    <h2 className="mb-4 text-uppercase">Related Cars</h2>

                    <div className="row g-4">
                        {[
                            "/img/car-rent-1.png",
                            "/img/car-rent-2.png",
                            "/img/car-rent-3.png",
                            "/img/car-rent-4.png",
                        ].map((img, index) => (
                            <div key={index} className="col-lg-3 col-md-6">
                                <div className="card h-100 shadow-sm border-0">
                                    <img src={img} className="card-img-top p-3" alt="car" />

                                    <div className="card-body text-center">
                                        <h5 className="text-uppercase">Mercedes Benz R3</h5>

                                        <div className="d-flex justify-content-center gap-3 my-3">
                                            <small><i className="fa fa-car text-primary me-1" />2015</small>
                                            <small><i className="fa fa-cogs text-primary me-1" />AUTO</small>
                                            <small><i className="fa fa-road text-primary me-1" />25K</small>
                                        </div>

                                        <button className="btn btn-primary w-100">
                                            $99 / Day
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            {/* Related Cars End */}

            {/* Back to Top */}
            <a href="#" className="btn btn-lg btn-primary btn-lg-square back-to-top">
                <i className="fa fa-angle-double-up" />
            </a>
        </>
    )
}