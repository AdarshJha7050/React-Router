import React from "react";
import { useNavigate } from "react-router-dom";

const Navbar2 = () => {
  const navigate = useNavigate();
  return (
    <div className="py-3 px-5 bg-cyan-700">
      <button
        onClick={() => {
          navigate("/");
        }}
        className=" font-medium bg-amber-950 px-6 py-3 m-2 rounded cursor-pointer active:scale-95"
      >
        Return to Home Page
      </button>

      <button
        onClick={() => {
          navigate(-1);
        }}
        className=" font-medium bg-amber-950 px-6 py-3 m-2 rounded cursor-pointer active:scale-95"
      >
        Back
      </button>
       <button
        onClick={() => {
          navigate(+1);
        }}
        className=" font-medium bg-amber-950 px-6 py-3 m-2 rounded cursor-pointer active:scale-95"
      >
        Next
      </button>
    </div>
  );
};

export default Navbar2;
