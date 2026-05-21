import { useState } from "react";
import { registerUser } from "../services/api";
import { useNavigate } from "react-router-dom";

const Register = () => {

  const [username, setUsername] = useState("");
  const [mail, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate =useNavigate();
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await registerUser(
        username,
        mail,
        password
      );

      console.log(response.data);
      setEmail("");
      setPassword("");
      setUsername("");
      navigate("/login")

    } catch (error) {

      console.log(error);

      alert("Register Failed");
    }
  };

return (
  <div className="min-h-screen flex items-center justify-center px-4">

    <div className="w-full max-w-md bg-white rounded-3xl shadow-lg p-10">

      <div className="text-center mb-8">

        <h1 className="text-3xl font-bold text-blue-500">
          Welcome
        </h1>

        <p className="text-sm text-blue-800 mt-2">
          Register to continue
        </p>

      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >

        <div>
           <label className="block text-sm font-medium text-gray-700 mb-2">
            Username
          </label>

          <input
            type="text"
            placeholder="Enter your Username"
            onChange={(e)=>
              setUsername(e.target.value)
            }
            className=" w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-black"
          />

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
            className=" w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-black
            "
          />

        </div>

        <button
          type="submit"
          className=" w-full rounded-xl bg-blue-500 py-3 text-sm font-semibold text-white transition hover:opacity-90"
        >
          Register
        </button>

      </form>

    </div>

  </div>
);
};

export default Register;