import { collection, deleteDoc, doc, getFirestore, onSnapshot, query, where } from "firebase/firestore";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import { db } from "../../../Firebase";
import { getAuth } from "firebase/auth";


export default function TrackBooking() {
    const [data, setData] = useState([]);
    const [user, setUser] = useState(null);
    const auth = getAuth();
    const db = getFirestore();

    useEffect(() => {
        let unsubscribeBooking = null;

        const unsubscribeAuth = auth.onAuthStateChanged((currentUser) => {
            if (currentUser) {
                setUser(currentUser);
                unsubscribeBooking = getBookingData(currentUser.uid);
            } else {
                setUser(null);
                setData([]);
            }
        });

        // Cleanup
        return () => {
            if (unsubscribeBooking) unsubscribeBooking();
            unsubscribeAuth();
        };
    }, []);

    const getBookingData = (userId) => {
        const vehicleCollection = query(
            collection(db, "bookings"),
            where("userId", "==", userId)
        );

        const unsubscribe = onSnapshot(vehicleCollection, (snapshot) => {
            const vehicles = snapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data(),
            }));
            setData(vehicles);
        });

        return () => unsubscribe;
    };



return (
    <>
        <div className="container pt-5 pb-3">
            <h1 className="display-4 text-uppercase text-center mb-5">Track Booking</h1>
            <table className="table table-striped">
                <thead>
                    <tr>
                        <th scope="col">S. No.</th>
                        <th scope="col">Full Name</th>
                        <th scope="col">Email</th>
                        <th scope="col">Contact Number</th>
                        <th scope="col">Start Date</th>
                        <th scope="col">End Date</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        data?.map((el, index) => ((
                            <>
                                <tr>
                                    <th scope="row">{index + 1}</th>
                                    <td>{el.fullName}</td>
                                    <td>{el.email}</td>
                                    <td>{el.contactNumber}</td>
                                    <td>{el.startDate}</td>
                                    <td>{el.endDate}</td>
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