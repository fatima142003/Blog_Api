import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { TOKEN_STORAGE_KEY, USER_DETAILS_STORAGE_KEY } from "./auth.js";
import { EndPoints_API } from "./api.js";



export default function Login(){
 const navigate = useNavigate();
 const location = useLocation();
 const [formData,setFormData]=useState({
    email:"",
    password:"",
 }

 );
const [showPassword, setShowPassword] = useState(false);
const [loading, setLoading] = useState(false);
const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if(!formData.email || !formData.password){
        setError("Please enter your email and password.");
        return;
    }
    setLoading(true);
    setError("");

    try {
      const response = await axios.post(EndPoints_API.AUTH.LOGIN, formData);
      const token =
        response.data?.token ??
        response.data?.accessToken ??
        response.data?.data?.token ??
        response.data?.data?.accessToken ??
        (typeof response.data?.data === "string" ? response.data.data : null);

      if (!token) {
        throw new Error("Login succeeded, but the server did not return an authentication token.");
      }

      localStorage.setItem(TOKEN_STORAGE_KEY, token);
      const userDetails = response.data?.user ?? response.data?.data?.user ?? response.data?.data?.userDetails ?? {
        email: formData.email.trim().toLowerCase(),
      };
      localStorage.setItem(USER_DETAILS_STORAGE_KEY, JSON.stringify(userDetails));
      localStorage.removeItem("registeredUsers");
      localStorage.removeItem("currentUser");
      navigate("/blogs");
    } catch (requestError) {
      const serverMessage = requestError.response?.data?.message;

      if (serverMessage) console.error("Login API error:", serverMessage);

      if (requestError.response?.status >= 500) {
        setError("The login server encountered an error. Please try again later.");
      } else {
        setError(
          serverMessage ||
          requestError.message ||
          "Login failed. Please check your details and try again."
        );
      }
    } finally {
      setLoading(false);
    }

}


return(
    <div className="LoginPage">
        <div className="Page-header">
            <h2>Login Page</h2>
        </div>
        <main className="login-fields">
            {location.state?.message && <p role="status">{location.state.message}</p>}
            <form onSubmit={handleSubmit}>
                <div className="Email">
                    <label>Email Address</label>
                    <input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    value={formData.email}
                    onChange={handleChange}
                    />
                </div>
                <div className="Password">
                    <label>Password</label>
                    <input
                     type={showPassword ? "text" : "password"}

                    name="password"
                    placeholder="Enter password"
                    value={formData.password}
                    onChange={handleChange}
                    />
                </div>
                {error && <p role="alert">{error}</p>}
                    <span onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? "Hide" : "Show"}
              </span>

          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>

            </form>
             <p className="signup-text">
          Don't have an account? <Link to="/register">Sign Up</Link>
        </p>

        </main>
    </div>
)
}
