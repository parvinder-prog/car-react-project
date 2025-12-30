import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { db } from "../Firebase";
import { collection, onSnapshot } from "firebase/firestore";


export default function Dashboard() {

  const [VehicleData, setVehicleData] = useState([])
  const [QueriesData, setQueriesData] = useState([])
  const [BookingData, setBookingData] = useState([])
  const [UsersData, setUsersData] = useState([])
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
  }, []) // Vehicle Data Fetching

  useEffect(() => {
    const getData = () => {
      const queriesCollection = collection(db, "queries");

      const unSubscribe = onSnapshot(queriesCollection, (snapShot) => {
        let queries = snapShot.docs.map((el) => ({
          id: el.id,
          ...el.data() // spread operator to get all fields of the document
        }))
        setQueriesData(queries)
      })
      return () => unSubscribe();
    }
    getData()
  }, []) // Queries Data Fetching


  useEffect(() => {
    const getData = () => {
      const vehicleCollection = collection(db, "bookings");

      const unSubscribe = onSnapshot(vehicleCollection, (snapShot) => {
        let vehicles = snapShot.docs.map((el) => ({
          id: el.id,
          ...el.data() // spread operator to get all fields of the document
        }))
        setBookingData(vehicles)
      })

      return () => unSubscribe();
    }
    getData()
  }, []) // Booking Data Fetching


  useEffect(() => {
    const getData = () => {
      const usersCollection = collection(db, "users");

      const unSubscribe = onSnapshot(usersCollection, (snapShot) => {
        let users = snapShot.docs.map((el) => ({
          id: el.id,
          ...el.data() // spread operator to get all fields of the document
        }))
        setUsersData(users)
      })

      return () => unSubscribe();
    }
    getData()
  }, []) // Users Data Fetching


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

      {/* Page Header Start */}
      <div className="container-fluid page-header" data-aos="fade-up" style={{marginTop: "90px"}}>
        <h1 className="display-3 text-uppercase text-white mb-3"> Dashboard</h1>
        <div className="d-inline-flex text-white">
          <h6 className="text-uppercase m-0">
            <Link to="/" className="text-white">Home</Link>
          </h6>
          <h6 className="text-body m-0 px-3">/</h6>
          <h6 className="text-uppercase text-body m-0"> Dashboard</h6>
        </div>
      </div>
      {/* Page Header Start */}


      {/* Dashboard Content Start */}
      <div className="container pt-5 mb-5" data-aos="fade-up">

        <div className="row">
          <div className="col-md-6 col-lg-6 mb-4" data-aos="fade-up" data-aos-delay="100">
            <div className="card border-0 shadow-lg">
              <div className="card-body">
                <div className="d-flex align-items-center">
                  <div className="icon-rounded bg-primary text-white mr-3">
                    <i className="fa fa-users fa-2x"></i>
                  </div>

                  <div>
                    <h3 className="mb-0">Total Users</h3>
                    <h5 className="mb-0">{UsersData.length}</h5>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-6 col-lg-6 mb-4 me-3" data-aos="fade-up" data-aos-delay="100">
            <div className="card border-0 shadow-lg">
              <div className="card-body">
                <div className="d-flex align-items-center">
                  <div className="icon-rounded bg-primary text-white mr-3">
                    <i className="fa fa-car fa-2x"></i>
                  </div>

                  <div>
                    <h3 className="mb-0">Total Vehicles</h3>
                    <h5 className="mb-0">{VehicleData.length}</h5>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        <div className="row">
          <div className="col-md-6 col-lg-6 mb-4" data-aos="fade-up" data-aos-delay="100">
            <div className="card border-0 shadow-lg">
              <div className="card-body">
                <div className="d-flex align-items-center">
                  <div className="icon-rounded bg-primary text-white mr-3">
                    <i className="fa fa-calendar-check fa-2x"></i>
                  </div>

                  <div>
                    <h3 className="mb-0">Total Bookings</h3>
                    <h5 className="mb-0">{BookingData.length}</h5>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-6 col-lg-6 mb-4 me-3   " data-aos="fade-up" data-aos-delay="100">
            <div className="card border-0 shadow-lg">
              <div className="card-body">
                <div className="d-flex align-items-center">
                  <div className="icon-rounded bg-primary text-white mr-3">
                    <i className="fa fa-question-circle fa-2x"></i>
                  </div>

                  <div>
                    <h3 className="mb-0">Total Queries</h3>
                    <h5 className="mb-0">{QueriesData.length}</h5>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
      {/* Dashboard Content End */}

    </>

  )
}