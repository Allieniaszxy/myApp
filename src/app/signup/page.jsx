"use client";

import { useState } from "react";

export default function SignUpPage() {
  const [users, setUsers] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
  };
  return (
    <div>
      <div className="h-screen w-full flex items-center justify-center">
        <div className="w-[500px] border border-black  shadow-md rounded p-[15px]">
          <h1 className="text-center text-3xl m-2.5">Register</h1>
          <div className="flex flex-col items-center">
            <form action="">
              <div className="flex items-center gap-5 m-4">
                <label htmlFor="" className="text-2xl">
                  Name:
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  placeholder="Enter your name"
                  className="w-[85%] border p-2"
                  // onChange=()
                />
              </div>
              <div className="flex items-center gap-5 m-4">
                <label htmlFor="" className="text-2xl">
                  Email:
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  placeholder="Enter your email"
                  className="w-[85%] border p-2"
                  // onChange={}
                />
              </div>
              <div className="flex items-center gap-5 m-4">
                <label htmlFor="" className="text-2xl">
                  Password:
                </label>
                <input
                  type="password"
                  name="password"
                  id="password"
                  placeholder="Enter your password"
                  className="w-[85%] border p-2"
                  // onChange={}
                />
              </div>
              <div className="flex items-center gap-5 m-4">
                <label htmlFor="" className="text-2xl ">
                  Confirm Password:
                </label>
                <input
                  type="password"
                  name="password"
                  id="confirmPassword"
                  placeholder="Password"
                  className="w-[85%] border p-2"
                  // onChange={}
                />
              </div>

              <button
                onClick={handleSubmit}
                type="submit"
                className="w-full bg-blue-500 text-white py-3 rounded font-bold"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
