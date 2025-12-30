import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../Firebase";
import { useState, useEffect } from "react";

export default function ManageQueries() {

    const [QueriesData, setQueriesData] = useState([])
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
    }, [])


    const handleReply = (email, subject, message) => {
        const gmailURL = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
        window.open(gmailURL, '_blank');
    };


    return (
        <>
            <div className="container pt-5 pb-3">
                <h1 className="display-4 text-uppercase text-center mb-5">Manage Queries</h1>

                <table className="table table-striped">
                    <thead>
                        <tr>
                            <th scope="col">S. no.</th>
                            <th scope="col">User Name</th>
                            <th scope="col">User Email</th>
                            <th scope="col">Subject</th>
                            <th scope="col">Message</th>
                        </tr>
                    </thead>

                    <tbody>
                        {
                            QueriesData?.map((el, index) => ((
                                <>
                                    <tr>
                                        <th scope="row">{index + 1}</th>
                                        <td>{el.name}</td>
                                        <td>{el.email}</td>
                                        <td>{el.message}</td>
                                        <td>{el.subject}</td>
                                        <td>
                                            <button className="btn btn-success btn-lg w-50 fs-6 p-0"
                                                onClick={() => handleReply(el?.email, el?.subject, el?.message)}
                                            >Reply
                                            </button>
                                        </td>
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