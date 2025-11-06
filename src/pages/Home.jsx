import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 text-center px-4">
      <h1 className="text-5xl font-extrabold text-blue-700 mb-6">
        Welcome to Expense Tracker Pro 💸
      </h1>
      <p className="text-lg text-gray-600 max-w-xl mb-8">
        Manage your daily expenses, visualize spending trends, and take control of your finances with ease.
      </p>
      <Link
        to="/add"
        className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-lg text-lg hover:scale-105 transition"
      >
        Get Started →
      </Link>
    </div>
  );
};

export default Home;
