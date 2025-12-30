import { collection, deleteDoc, doc, onSnapshot } from "firebase/firestore";
import { db } from "../Firebase";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";


export default function ManageVehicle() {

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
        <h1 className="display-4 text-uppercase text-center mb-5">Manage Vehicle</h1>

        <table className="table table-striped">
          <thead>
            <tr>
              <th scope="col">S. No.</th>
              <th scope="col">Vehicle Name</th>
              <th scope="col">Brand</th>
              <th scope="col">Model</th>
              <th scope="col">Year</th>
              <th scope="col">Color</th>
              <th scope="col">Number Plate</th>
              <th scope="col">Image</th>
            </tr>
          </thead>

          <tbody>
            {
              VehicleData?.map((el, index) => ((

                <>
                  <tr>
                    <th scope="row">{index + 1}</th>
                    <td>{el.vehicleName}</td>
                    <td>{el.brandName}</td>
                    <td>{el.modelName}</td>
                    <td>{el.yearName}</td>
                    <td>{el.colorName}</td>
                    <td>{el.numberPlate}</td>
                    <td><img src={el.imageUrl} height={100} alt="" /></td>


                    <td>
                      <button className=" btn btn-danger" onClick={() => deleteData(el.id)}>Delete</button>
                      <Link to={`/admin/updateVehicle/${el.id}`}><button className=" btn btn-info">Update</button></Link>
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