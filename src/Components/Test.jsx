import React from "react";

const Test = () => {
  return (
    <nav className="bg-gray-500 text-white px-6 py-4 shadow-md">
      <div className="flex items-center  mx-auto">
        <h2>Akash_Manhas</h2>
        <div className=" flex gap-8 items-center ml-auto">
          <a className="hover:text-green-500" href="/">
            Home
          </a>
          <a className="hover:text-green-500" href="/about">
            About
          </a>
          <a className="hover:text-green-500" href="/feature">
            Feature
          </a>
          <a className="hover:text-green-500" href="/contact">
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Test;
