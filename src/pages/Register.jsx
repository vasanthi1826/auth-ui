import { useState } from "react";
import { Link } from "react-router-dom";
import { FiEye, FiEyeOff } from "react-icons/fi";
import AuthLayout from "../components/AuthLayout";
import img from "../assets/people.svg";
export default function Register() {
    const [form, setForm] =useState({
        name: "",
        email: "",
        password: "",
        confirm: "",
    });
    const [show, setShow] = useState(false);
    const [error, setError] =useState("");
    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });
            const handleSubmit = (e) => {
                e.preventDefault();
                if (!form.name || !form.email || !form.password || !form.confirm) {
                    setError("please fill all fields");
                    return;
                }
                if (form.password !== form.confirm) {
                    setError("password do not match");
                    return;
                }
                setError("");
                alert("Registered successfully");
                };
                return (
                    <AuthLayout
                    heading="join us and grow your business."
                    text="Create your account and start managing your store in minutes."
                    image={img}
                    >
                        <h1>Create Account</h1>
                        <p className="sub">please fill the details to register</p>
                        <form onSubmit={handleSubmit}>
                            <input
                            name="name"
                            placeholder="Full name"
                            value={form.name}
                            onChange={handleChange}
                            />
                            <input
                            name="email"
                            type="email"
                            placeholder="Email address"
                            value={form.email}
                            onChange={handleChange}
                            />
                            <div className="pass">
                                <input
                                name="password"
                                type={show ? "text" : "password"}
                                placeholder="password"
                                value={form.password}
                                onChange={handleChange}
                                />
                                <span onClick={() => setShow(!show)}>
                                    {show ? <FiEyeOff /> : <FiEye />}
                                </span>
                            </div>
                            <input
                            name="confirm"
                            type="password"
                            placeholder="confirm password"
                            value={form.confirm}
                            onChange={handleChange}
                            />
                                {error && <p className="error">{error}</p>}
                                <button className="btn" type="submit">Create Account</button>
                                </form>
                                <p className="switch">
                                    Already have an account? <Link to="/">Login</Link>
                                </p>
                                </AuthLayout>
                );
            }


                            

                        
                        
                    
                
            
        
    
