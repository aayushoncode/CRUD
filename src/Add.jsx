/** @format */
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

const Add = ({ addUser }) => {
  const [user, setuser] = useState({ name: "", email: "", age: "" });

  const navigate = useNavigate();
  const handlechange = (e) => {
    setuser({ ...user, [e.target.name]: e.target.value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    addUser(user);
    navigate("/");
    console.log(addUser);
  };

  return (
    <div className="h-screen flex justify-center mt-12 ">
      <div className="h-[40vh] w-[40vw] shadow-2xl flex flex-col  items-center p-5">
        <h1 className="text-2xl font-bold ">Add User</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            onChange={handlechange}
            type="text"
            name="name"
            value={user.name}
            placeholder="Enter Name"
            className="border-2 border-gray-300 rounded-lg p-2 mt-5 w-full"></input>
          <input
            onChange={handlechange}
            type="Email"
            name="email"
            value={user.email}
            placeholder="Enter Email"
            className="border-2 border-gray-300 rounded-lg p-2 mt-5 w-full"></input>
          <input
            onChange={handlechange}
            type="number"
            name="age"
            value={user.age}
            placeholder="Enter Age"
            className="border-2 border-gray-300 rounded-lg p-2 mt-5 w-full"
          />
          <Link to="/home" className="text-white">
            <button
              type="submit"
              className="border-2 bg-blue-500 rounded-lg p-2 mt-5 w-190 cursor-pointer   ">
              Add User
            </button>
          </Link>
        </form>
      </div>
    </div>
  );
};

export default Add;
