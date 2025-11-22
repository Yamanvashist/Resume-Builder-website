import axios from "axios";
import { useState } from "react";
import background from "../assets/background3.jpg";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const SignUp = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:4000/api/user/signup", {
        username,
        email,
        password,
      },{withCredentials : true});
      setMessage(res.data.message);
      setUsername("");
      setEmail("");
      setPassword("");
      if(res.status === 201){
        navigate("/login")
      }
    } catch (err) {
      setMessage(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-linear-to-br from-[#6352EC] to-[#bf68c4] p-4">
      <div className="flex w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden h-[500px]">

        {/* Left Image */}
        <div className="hidden md:block w-1/2 relative">
          <img src={background} alt="bg" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-black/20"></div>
          <h1 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
             text-white text-6xl font-extrabold tracking-tight drop-shadow-2xl font-sans">
            Sign Up
          </h1>
        </div>

        {/* Right Form */}
        <div className="w-full md:w-1/2 flex flex-col p-10 items-center justify-center">
          <h1 className="text-3xl font-semibold text-gray-700 mb-6">
            User Sign Up
          </h1>

          <form onSubmit={handleSubmit} className="flex flex-col space-y-4">

            <input
              type="text"
              placeholder="Username"
              name="username"
              autoComplete="username"
              className="border rounded-lg px-4 py-2 w-80 outline-none focus:ring-2 focus:ring-[#6352EC]"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />

            <input
              type="email"
              placeholder="Email"
              name="email"
              autoComplete="username"
              className="border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-[#6352EC]"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Password"
              name="password"
              autoComplete="new-password"
              className="border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-[#6352EC]"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            {message && (
              <p className="text-center mb-4 text-red-500 font-medium">{message}</p>
            )}

            <button
              type="submit"
              className="mt-2 bg-[#6352EC] text-white py-2 rounded-lg hover:bg-[#5746d8] transition-all"
            >
              Sign Up
            </button>
          </form>

          <p className="mt-4 text-gray-600 text-sm">
            Already have an account?{" "}
            <span className="text-[#6352EC] font-semibold cursor-pointer hover:underline">
              <Link to="/login">Login</Link>
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
