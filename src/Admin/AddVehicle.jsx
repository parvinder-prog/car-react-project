import axios from "axios";
import { useState } from "react";
import { collection, addDoc, Timestamp } from "firebase/firestore";
import { db } from "../Firebase";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";

export default function AddVehicle() {

  const [vehicleName, SetVehicleName] = useState("");
  const [brandName, setBrandName] = useState("");
  const [modelName, setModelName] = useState("");
  const [yearName, setYearName] = useState("");
  const [colorName, setColorName] = useState("");
  const [numberPlate, SetnumberPlate] = useState("");
  const [image, Setimage] = useState("");
  const nav = useNavigate();

  const addVehicle = async (e) => {
    e.preventDefault();

    try {
      const vehicleCollection = collection(db, "vehicles");

      const formData = new FormData();
      formData.append("file", image);
      formData.append("upload_preset", "car-images");

      const cloudName = "dqogsl4k0";
      const res = await axios.post(
        `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
        formData
      );

      const imageUrl = res.data.secure_url;

      const newVehicle = {
        vehicleName,
        brandName,
        modelName,
        yearName,
        colorName,
        numberPlate,
        imageUrl,
        status: "Active",
        createdAt: Timestamp.now()
      };

      await addDoc(vehicleCollection, newVehicle);
      toast.success("Vehicle added successfully 🚗");
      nav("/admin/adminManage");



    } catch (err) {
      toast.error(err.message);
      console.log(err);
    }
  };

  

  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />

      <div className="container-fluid py-5">
        <div className="container pt-5 pb-3">
          <h1 className="display-4 text-uppercase text-center mb-5">
            Add Vehicle
          </h1>

          <div className="row">
            <div className="col-lg-8 mx-auto">
              <div className="contact-form bg-light p-4">

                <form onSubmit={addVehicle}>

                  <input
                    className="form-control mb-3"
                    placeholder="Vehicle Name"
                    name="vehicleName"
                    onChange={(e) => SetVehicleName(e.target.value)}
                  />

                  <input
                    className="form-control mb-3"
                    placeholder="Brand"
                    name="brandName"
                    onChange={(e) => setBrandName(e.target.value)}
                  />

                  <input
                    className="form-control mb-3"
                    placeholder="Model"
                    name="modelName"
                    onChange={(e) => setModelName(e.target.value)}
                  />

                  <input
                    type="number"
                    className="form-control mb-3"
                    placeholder="Year"
                    name="yearName"
                    onChange={(e) => setYearName(e.target.value)}
                  />

                  <input
                    className="form-control mb-3"
                    placeholder="Color"
                    name="colorName"
                    onChange={(e) => setColorName(e.target.value)}
                  />

                  <input
                    className="form-control mb-3"
                    placeholder="Number Plate"
                    name="numberPlate"
                    onChange={(e) => SetnumberPlate(e.target.value)}
                  />

                  <input
                    type="file"
                    className="form-control mb-4"
                    onChange={(e) => Setimage(e.target.files[0])}
                    required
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
