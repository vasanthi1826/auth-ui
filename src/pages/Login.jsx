import { useState } from "react";
import { Link } from "react-router-dom";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook } from "react-icons/fa";
import AuthLayout from "../components/AuthLayout";
import img from "../assets/people.svg";
export default function Login() {
    const [email, setEmail ] = useState("");
    const [password, setPassword] = useState("");
    const [show,setShow] =useState(false);
    const [error, setError] = useState("");
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!email || !password) {
            setError("please fill all fields");
            return;
        }
setError("");
alert("Login success");
    };
    return (
        <AuthLayout
        heading="Simplify management with our deshboard."
        text="Simlify your e-commerce management with our-friendly admin dashboard."
        image={img}
>
    <h1>Welcome Back</h1>
    <p className="sub">Please login to your account</p>
    <from onSubmit={handleSubmit}>
        <input
        type="email"
        placeholder="Email address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        />
        <div className="pass">
            <input
            type={show ? "text" : "password"}
            placeholder="password"
            value={password}
            onChange={(e) => password(e.target.value)}
            />
            <span onClick={() => setShow(!show)}>
                {show ? <FiEyeOff /> : <FiEye />}
            </span>
        </div>
        <a href="#" className="forgot">Forgot password?</a>
        {error && <p className="error">{error}</p>}
        <button className="btn" type="submit">Login</button>    
    </from>
    <div className="divider"><span>Or Login with</span></div>
    <div className="social">
        <button type="button"><FcGoogle /> Google</button>
        <button type="button"><FaFacebook color="#1877f2" />
        Facebook</button>
    </div>
    <p className="switch">
        Don't have an account? <Link to="/register">Signup</Link>
    </p>
</AuthLayout>
    );
}








        
    

    
