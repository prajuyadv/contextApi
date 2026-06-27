import React, { useContext, useEffect } from "react";
import { AuthContext } from "../authContext/authContext";
import { CounterContext } from "../counterContext/counterContext";
import { useNavigate } from "react-router-dom";

const Screen = () => {
  const navigate = useNavigate();

  const counter = useContext(CounterContext);
  const auth = useContext(AuthContext);

  if (!counter || !auth) {
    throw new Error("Context Provider missing");
  }

  const { count, increment, decrement } = counter;
  const { user, login } = auth;

  useEffect(() => {
    if (user) {
      const timer = setTimeout(() => {
        navigate("/logout", { replace: true });
      }, 300);

      return () => clearTimeout(timer);
    }
  }, [user, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      <div className="bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl rounded-2xl p-8 w-[320px] text-center text-white">

        <h1 className="text-5xl font-bold mb-6 tracking-wide">
          {count}
        </h1>

        <div className="flex flex-col gap-3">

          <button
            onClick={increment}
            className="bg-green-500 hover:bg-green-600 hover:scale-105 transition-all py-2 rounded-lg font-semibold shadow-md"
          >
            Increment
          </button>

          <button
            onClick={decrement}
            className="bg-red-500 hover:bg-red-600 hover:scale-105 transition-all py-2 rounded-lg font-semibold shadow-md"
          >
            Decrement
          </button>

          <button
            onClick={login}
            disabled={user}
            className={`py-2 rounded-lg font-semibold shadow-md transition-all hover:scale-105 ${
              user
                ? "bg-gray-500 cursor-not-allowed"
                : "bg-blue-500 hover:bg-blue-600"
            }`}
          >
            {user ? "Logged In" : "Login"}
          </button>

        </div>
      </div>
    </div>
  );
};

export default Screen;