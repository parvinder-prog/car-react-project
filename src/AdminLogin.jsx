import { signInWithEmailAndPassword, signOut } from "firebase/auth";
import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore"
import { toast } from "react-toastify"
import { Link, useNavigate } from "react-router-dom";
import { auth, db } from "./Firebase";
import Aos from "aos";


export default function AdminLogin() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const nav = useNavigate()

    const AdminLoginHandle = async (e) => {
        e.preventDefault();

        try {
            const userCredentials = await signInWithEmailAndPassword(auth, email, password)
            const user = userCredentials.user

            const userRef = doc(db, "users", user.uid)
            const userData = getDoc(userRef)

            if ((await userData).exists()) {
                const userData1 = (await userData).data()

                if (userData1.role == "admin" && userData1.status == "active") {
                    toast.success("Login Successfully")
                    nav("/admin")
                }
                else {
                    signOut(auth)
                    toast.error("Access Denied")
                }
            }
            else {
                toast.error("Data not found")
            }
        }

        catch (err) {
            toast.error(err.message)
        }
    }

    useEffect(() => {
        Aos.init({
            duration: 800,
            easing: "ease-in-out",
            once: true,       // animation runs only once
            offset: 60,
        });
    }, []); // for animation useEffect

    return (
        <>
            {/* Page Header Start */}
            <div className="container-fluid page-header bg-secondary mt-5" data-aos="fade-up">
                <div className="container text-center">
                    <h1 className="display-4 text-white mb-3">Admin Login</h1>
                    <div className="d-inline-flex text-white">
                        <p className="m-0">
                            <Link className="text-white" to="/">
                                Home
                            </Link>
                        </p>
                        <i className="fa fa-angle-double-right pt-1 px-3" />
                        <p className="m-0">Admin Login</p>
                    </div>
                </div>
            </div>
            {/* Page Header End */}

            {/* Register Start */}
            <form onSubmit={AdminLoginHandle} data-aos="fade-down">
                <div className="container-fluid">
                    <div className="container">
                        <div className="row justify-content-center">
                            <div className="col-lg-6">
                                <div className="bg-light p-5 rounded">

                                    <div className="form-group">
                                        <label>Email</label>
                                        <input
                                            type="email"
                                            className="form-control p-4"
                                            placeholder="Enter your email"
                                            value={email}
                                            onChange={(e) => { setEmail(e.target.value) }}
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label>Password</label>
                                        <input
                                            type="password"
                                            className="form-control p-4"
                                            placeholder="Create a password"
                                            value={password}
                                            onChange={(e) => { setPassword(e.target.value) }}
                                        />
                                    </div>


                                    <button
                                        type="submit"
                                        className="btn btn-primary btn-block py-3"
                                    >
                                        Login
                                    </button>


                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </form>
            {/* Register End */}
        </>
    );
}
