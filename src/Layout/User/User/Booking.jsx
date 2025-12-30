import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Link, useNavigate, useParams } from "react-router-dom";
import { db } from "../../../Firebase";
import { collection, addDoc, Timestamp, doc, getDoc } from "firebase/firestore";
import { toast } from "react-toastify";
import { getAuth } from "firebase/auth";



export default function Booking() {
    useEffect(() => {
        AOS.init({
            duration: 800,
            easing: "ease-in-out",
            once: true,       // animation runs only once
            offset: 60,
        });
    }, []);
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [contactNumber, setContactNumber] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [vehicleName, setVehicleName] = useState("");
    const [brandName, setBrandName] = useState("");
    const [modelName, setModelName] = useState("");
    const [yearName, setYearName] = useState("");
    const [colorName, setColorName] = useState("");
    const [numberPlate, SetnumberPlate] = useState("");

    const bookinghandler = async (e) => {
        e.preventDefault();

        try {
            const bookingCollection = collection(db, "bookings");
            const auth = getAuth();
            const user = auth.currentUser;

            const bookingQueries = {
                fullName,
                email,
                contactNumber,
                startDate,
                endDate,
                vehicleName,
                brandName,
                modelName,
                yearName,
                colorName,
                numberPlate,
                userId: user.uid,
                createdAt: Timestamp.now()
            };

            await addDoc(bookingCollection, bookingQueries);
            toast.success("Booking submitted successfully");
            nav("/");

        } catch (err) {
            toast.error(err.message);
            console.log(err);
        }
    };
    const nav = useNavigate()
    const params = useParams()
    const ID = params.id

    const getData = async () => {
        try {
            const docRef = doc(db, "vehicles", ID)
            const docSnap = await getDoc(docRef)
            console.log(docSnap.data)
            if (docSnap.exists()) {
                setVehicleName(docSnap.data().vehicleName)
                setBrandName(docSnap.data().brandName)
                setModelName(docSnap.data().modelName)
                setYearName(docSnap.data().yearName)
                setColorName(docSnap.data().colorName)
                SetnumberPlate(docSnap.data().numberPlate)
            }
            else {
                toast.error("Data not found")
            }
        }
        catch (err) {
            toast.error(err.message)
            console.log(err.code)
            console.log(err.message)
        }
    }

    useEffect(() => {
        getData();
    }, [])

    return (
        <>
            {/* Page Header Start */}
            <div className="container-fluid page-header mt-5" data-aos="fade-in">
                <h1 className="display-3 text-uppercase text-white mb-3">Car Booking</h1>
                <div className="d-inline-flex text-white">
                    <h6 className="text-uppercase m-0">
                        <Link className="text-white" to="/">
                            Home
                        </Link>
                    </h6>
                    <h6 className="text-body m-0 px-3">/</h6>
                    <h6 className="text-uppercase text-body m-0">Car Booking</h6>
                </div>
            </div>
            {/* Page Header Start */}


            {/* Car Booking Start */}
            <div className="container-fluid pb-5 pt-5" data-aos="fade-up">
                <div className="container">
                    <div className="row justify-content-center">
                        <form onSubmit={bookinghandler} className="col-lg-8">
                            <div>
                                <h2 className="mb-2 text-center mb-5">Booking Detail</h2>
                                <div className="mb-2">
                                    <div className="form-group">
                                        <label htmlFor="endDate" style={{ color: "#2b2e4a" }}>Full Name</label>
                                        <input
                                            type="text"
                                            className="form-control p-2"
                                            required="required"
                                            value={fullName}
                                            onChange={(e) => setFullName(e.target.value)}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="endDate" style={{ color: "#2b2e4a" }}>Email</label>
                                        <input
                                            type="email"
                                            className="form-control p-2"
                                            required="required"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="endDate" style={{ color: "#2b2e4a" }}>Contact Number</label>
                                        <input
                                            type="number"
                                            className="form-control p-2"
                                            required="required"
                                            value={contactNumber}
                                            onChange={(e) => setContactNumber(e.target.value)}
                                        />
                                    </div>

                                    <div className="form-group">
                                        <div className="date mb-3" id="date1" data-target-input="nearest">
                                            <label htmlFor="endDate" style={{ color: "#2b2e4a" }}>Start Date</label>
                                            <input
                                                type="date"
                                                className="form-control p-2 datepicker-input"
                                                data-target="#date2"
                                                data-toggle="datepicker"
                                                value={startDate}
                                                onChange={(e) => setStartDate(e.target.value)}
                                            />
                                        </div>
                                        <div className="form-group">
                                            <div className="date" id="date2" data-target-input="nearest">
                                                <label htmlFor="endDate" style={{ color: "#2b2e4a" }}>End Date</label>
                                                <input
                                                    type="date"
                                                    className="form-control p-2 datepicker-input"
                                                    data-target="#date2"
                                                    data-toggle="datepicker"
                                                    value={endDate}
                                                    onChange={(e) => setEndDate(e.target.value)}
                                                />
                                            </div>
                                            <div className="btn btn-primary w-25 mt-5">
                                                <button className="btn text-white">Book Now</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </form>

                    </div>
                </div>
            </div>
            {/* Car Booking End */}

            {/* Back to Top */}
            <Link
                to="#"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="btn btn-lg btn-primary btn-lg-square back-to-top">
                <i className="fa fa-angle-double-up" />
            </Link>


        </>
    )
}