import { createUserWithEmailAndPassword } from "firebase/auth";
import { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { doc, setDoc, Timestamp } from "firebase/firestore";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import { auth, db } from "../../../Firebase";
import { HashLoader } from "react-spinners";

export default function Register() {
    useEffect(() => {
        AOS.init({
            duration: 800,
            easing: "ease-in-out",
            once: true,
            offset: 60,
        });
    }, []);

    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false); // loader state

    const registerHandle = async (e) => {
        e.preventDefault();

        try {
            setLoading(true); // show loader & hide UI

            const userCredentials = await createUserWithEmailAndPassword(
                auth,
                email,
                password
            );
            const user = userCredentials.user;

            const newUser = {
                name,
                email,
                password,
                uid: user.uid,
                role: "user",
                status: "Active",
                createdAt: Timestamp.now(),
            };

            const userRef = doc(db, "user", user.uid);
            await setDoc(userRef, newUser);

            toast.success("User registered successfully");

            // ⏳ loader visible then redirect
            setTimeout(() => {
                navigate("/login");
            }, 2000);

        } catch (err) {
            setLoading(false);
            toast.error(err.message);
            console.log(err);
        }
    };

    // FULL SCREEN LOADER
    if (loading) {
        return (
            <div
                className="d-flex justify-content-center align-items-center"
                style={{ height: "100vh" }}
            >
                <div role="status">
                    <HashLoader />
                </div>
            </div>
        );
    }

    return (
        <>
            {/* Page Header Start */}
            <div
                className="container-fluid page-header bg-secondary mt-5"
                data-aos="fade-up"
            >
                <div className="container text-center">
                    <h1 className="display-4 text-white mb-3">Register</h1>
                    <div className="d-inline-flex text-white">
                        <p className="m-0">
                            <Link className="text-white" to="/">
                                Home
                            </Link>
                        </p>
                        <i className="fa fa-angle-double-right pt-1 px-3" />
                        <p className="m-0">Register</p>
                    </div>
                </div>
            </div>
            {/* Page Header End */}

            {/* Register Form Start */}
            <form onSubmit={registerHandle} data-aos="zoom-in">
                <div className="container-fluid">
                    <div className="container">
                        <div className="row justify-content-center">
                            <div className="col-lg-6">
                                <div className="bg-light p-5 rounded">
                                    <h2 className="text-primary text-center mb-4">
                                        Create an Account
                                    </h2>

                                    <div className="form-group mb-3">
                                        <label>Name</label>
                                        <input
                                            type="text"
                                            className="form-control p-4"
                                            placeholder="Enter your full name"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            required
                                        />
                                    </div>

                                    <div className="form-group mb-3">
                                        <label>Email</label>
                                        <input
                                            type="email"
                                            className="form-control p-4"
                                            placeholder="Enter your email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            required
                                        />
                                    </div>

                                    <div className="form-group mb-4">
                                        <label>Password</label>
                                        <input
                                            type="password"
                                            className="form-control p-4"
                                            placeholder="Create a password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="btn btn-primary btn-block py-3 w-100"
                                        disabled={loading}
                                    >
                                        Register
                                    </button>

                                    <p className="text-center mt-4 mb-0">
                                        Already have an account?{" "}
                                        <Link to="/login" className="text-primary">
                                            Login
                                        </Link>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </form>
            {/* Register Form End */}
        </>
    );
}
