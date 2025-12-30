import { collection, deleteDoc, doc, onSnapshot } from "firebase/firestore";
import { db } from "../Firebase";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";


export default function ViewBooking() {

    const [VehicleData, setVehicleData] = useState([])
    const nav = useNavigate()

    useEffect(() => {
        const getData = () => {
            const vehicleCollection = collection(db, "bookings");

            const unSubscribe = onSnapshot(vehicleCollection, (snapShot) => {
                let vehicles = snapShot.docs.map((el) => ({
                    id: el.id,
                    ...el.data() // spread operator to get all fields of the document
                }))
                setVehicleData(vehicles)
            })

            return () => unSubscribe;
        }
        getData()
    }, [])


    const deleteData = async (id) => {
        try {
            const refDoc = doc(db, "vehicles", id)
            await deleteDoc(refDoc)
            toast.success("Data deleted Successfully");
        }
        catch (err) {
            toast.error(err.message);
        }
    }


    return (
        <>
            <div className="container pt-5 pb-3">
                <h1 className="display-4 text-uppercase text-center mb-5">View Booking</h1>
                <table className="table table-striped">
                    <thead>
                        <tr>
                            <th scope="col">S. No.</th>
                            <th scope="col">Name</th>
                            <th scope="col">Email</th>
                            <th scope="col">Contact</th>
                            <th scope="col">Start Date</th>
                            <th scope="col">End Date</th>
                            <th scope="col">Model</th>
                            <th scope="col">Brand</th>
                            <th scope="col">Year</th>
                            <th scope="col">No. Plate</th>
                            <th scope="col">Color</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            VehicleData?.map((el, index) => ((
                                <>
                                    <tr>
                                        <th scope="row">{index + 1}</th>
                                        <td>{el.fullName}</td>
                                        <td>{el.email}</td>
                                        <td>{el.contactNumber}</td>
                                        <td>{el.startDate}</td>
                                        <td>{el.endDate}</td>
                                        <td>{el.modelName}</td>
                                        <td>{el.brandName}</td>
                                        <td>{el.yearName}</td>
                                        <td>{el.numberPlate}</td>
                                        <td>{el.colorName}</td>
                                    </tr>
                                </>
                            )))
                        }
                    </tbody>
                </table>

            </div>
        </>

    )
}