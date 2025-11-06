import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white shadow-lg py-4 px-8 flex justify-between items-center">
      <h1 className="text-2xl font-bold tracking-wide">💰 Expense Tracker Pro</h1>
      <div className="flex space-x-6">
        <Link to="/" className="hover:text-gray-200 transition">Home</Link>
        <Link to="/dashboard" className="hover:text-gray-200 transition">Dashboard</Link>
        <Link to="/expenses" className="hover:text-gray-200 transition">Expenses</Link>
        <Link to="/add" className="hover:text-gray-200 transition">Add Expense</Link>
      </div>
    </nav>
  );
};

export default Navbar;
