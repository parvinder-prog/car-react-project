import axios from "axios";
import { useEffect, useState } from "react";
import { collection, addDoc, Timestamp, doc, getDoc } from "firebase/firestore";
import { db } from "../Firebase";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";
import { updateDoc } from "firebase/firestore";

export default function UpdateVehicle() {

    const [vehicleName, setVehicleName] = useState("");
    const [brandName, setBrandName] = useState("");
    const [modelName, setModelName] = useState("");
    const [yearName, setYearName] = useState("");
    const [colorName, setColorName] = useState("");
    const [numberPlate, SetnumberPlate] = useState("");
    const [image, Setimage] = useState("");
    const [prevImage, setPrevImage] = useState("")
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
                setPrevImage(docSnap.data().imageUrl)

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

    const updateVehicle = async (e) => {
        e.preventDefault()


        try {
            let imageUrl = prevImage;

            if (image) {
                const formData = new FormData();
                formData.append("file", image);
                formData.append("upload_preset", "car-images");

                const cloudName = "dqogsl4k0";
                const res = await axios.post(
                    `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
                    formData
                );

                imageUrl = res.data.secure_url;
            }

            const newVehicle = {
                
                vehicleName,
                imageUrl,
                brandName,
                modelName,
                yearName,
                colorName,
                numberPlate,
            }

            const refDoc = doc(db, "vehicles", ID)

            await updateDoc(refDoc, newVehicle)
            toast.success("Data Updated Successfully")
            nav("/admin/adminManage")
        }
        catch (err) {
            toast.error(err.message)
            console.log(err.code)
            console.log(err.message)
        }
    }

    return (
        <>

            <div className="container-fluid py-5">
                <div className="container pt-5 pb-3">
                    <h1 className="display-4 text-uppercase text-center mb-5">
                        Update Vehicle
                    </h1>

                    <div className="row">
                        <div className="col-lg-8 mx-auto">
                            <div className="contact-form bg-light p-4">

                                <form onSubmit={updateVehicle}>

                                    <input
                                        className="form-control mb-3"
                                        placeholder="Vehicle Name"
                                        name="vehicleName"
                                        value={vehicleName}
                                        onChange={(e) => setVehicleName(e.target.value)}
                                    />

                                    <input
                                        className="form-control mb-3"
                                        placeholder="Brand"
                                        name="brandName"
                                        value={brandName}
                                        onChange={(e) => setBrandName(e.target.value)}
                                    />

                                    <input
                                        className="form-control mb-3"
                                        placeholder="Model"
                                        name="modelName"
                                        value={modelName}
                                        onChange={(e) => setModelName(e.target.value)}
                                    />

                                    <input
                                        type="number"
                                        className="form-control mb-3"
                                        placeholder="Year"
                                        name="yearName"
                                        value={yearName}
                                        onChange={(e) => setYearName(e.target.value)}
                                    />

                                    <input
                                        className="form-control mb-3"
                                        placeholder="Color"
                                        name="colorName"
                                        value={colorName}
                                        onChange={(e) => setColorName(e.target.value)}
                                    />

                                    <input
                                        className="form-control mb-3"
                                        placeholder="Number Plate"
                                        name="numberPlate"
                                        value={numberPlate}
                                        onChange={(e) => SetnumberPlate(e.target.value)}
                                    />

                                    <div className="col-12 col-sm-12">
                                        <label>Previous Image </label>
                                        <img src={prevImage} height={100} />

                                    </div>

                                    <input
                                        type="file"
                                        className="form-control mb-4"
                                        onChange={(e) => Setimage(e.target.files[0])}

                                    />

                                    <button className="btn btn-primary px-5 py-3" type="submit">
                                        Submit
                                    </button>

                                </form>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
