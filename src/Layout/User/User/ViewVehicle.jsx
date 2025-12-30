import { Link } from 'react-router-dom'
import { collection, deleteDoc, doc, onSnapshot } from "firebase/firestore";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { db } from '../../../Firebase';

const ViewVehicle = () => {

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

    return (
        <>
            {/* Rent A Car Start */}
            <div className="container-fluid py-5" data-aos="fade-up" data-aos-duration="700">
                <div className="container pt-5 pb-3">
                    <h1 className="display-4 text-uppercase text-center mb-5">
                        View Vehicles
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
        </>
    )
}

export default ViewVehicle
