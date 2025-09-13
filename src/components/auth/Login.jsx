import React from "react";
import { supabase } from "../../lib/supabase";

export default function Login({ setIsLogin }) {
  const handleLogin = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const email = formData.get("email");
    const password = formData.get("password");
    await supabase.auth.signInWithPassword({
      email,
      password,
    });
  };
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Login Form</h1>
      <form onSubmit={handleLogin}>
        <input
          className="w-full border p-2 rounded-md"
          placeholder="Enter Your Email"
          name="email"
        />
        <input
          className="w-full border my-3 p-2 rounded-md"
          placeholder="Enter Your Password"
          name="password"
        />
        <button className="bg-blue-700 text-white p-2 rounded-md" type="submit">
          Login
        </button>
      </form>

      <div className="flex  items-center space-x-3 mt-3">
        <span className="text-sm italic font-light">
          Don't have any account ?
        </span>{" "}
        <button
          className="underline text-red-400 cursor-pointer italic"
          onClick={() => setIsLogin(false)}
        >
          {" "}
          Register here
        </button>
      </div>
    </div>
  );
}
