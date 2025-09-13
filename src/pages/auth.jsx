import React, { useState } from "react";
import Register from "../components/auth/Register";
import Login from "../components/auth/Login";
import { useApp } from "../context/app_context";

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  return (
    <div className="m-auto my-5 border max-w-lg  p-5 rounded-md">
      {isLogin ? (
        <Login setIsLogin={setIsLogin} />
      ) : (
        <Register setIsLogin={setIsLogin} />
      )}
    </div>
  );
}
