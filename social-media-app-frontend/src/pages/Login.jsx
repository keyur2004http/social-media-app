import { useState } from "react";
import { loginUser } from "../services/api";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigation = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const response = await loginUser(
        email,
        password
      );
      localStorage.setItem(
        "token",
        response.data
      );
      localStorage.setItem(
        "username",
        response.username
      );
      localStorage.setItem(
        "userId",
        response.userId
      );
      
      alert("Login Success");
      navigation("/home")
    
    } catch (error) {
      console.log(error);
      alert("Login Failed");
    }
  };

return (
  <div className="min-h-screen flex items-center justify-center px-4">

    <div className="w-full max-w-md bg-white rounded-3xl shadow-lg p-10">

      <div className="text-center mb-8">

        <h1 className="text-3xl font-bold text-blue-500">
          Welcome Back
        </h1>

        <p className="text-sm text-blue-500 mt-2">
          Login to continue
        </p>

      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email
          </label>

          <input
            type="email"
            placeholder="Enter your email"
            onChange={(e)=>
              setEmail(e.target.value)
            }
            className=" w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-black"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Password
          </label>

          <input
            type="password"
            placeholder="Enter password"
            onChange={(e)=>
              setPassword(e.target.value)
            }
            className=" w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-black"
          />
        </div>

        <div>
         <a className="pt-1  hover:text-bule" href="/register">New User ? </a>
        </div>

        <button
          type="submit"
          className=" w-full rounded-xl bg-blue-500 py-3 text-sm font-semibold text-white transition hover:opacity-90"
        >
          Login
        </button>         
      </form>
    </div>
  </div>
);
};

export default Login;