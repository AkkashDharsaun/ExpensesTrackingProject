import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const AddExpense = () => {
  const [form, setForm] = useState({ category: "", amount: "", note: "", date: "" });
  const navigate = useNavigate();
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("https://expensestrackingprojectbackend.onrender.com/expense_bp/expenses", form);
    alert("Expense added successfully!");
    navigate("/expenses");
    setForm({ category: "", amount: "", note: "", date: "" });
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      <form onSubmit={handleSubmit} className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-lg">
        <h2 className="text-2xl font-bold text-center mb-6 text-blue-700">Add Expense</h2>

        {["category", "amount", "note", "date"].map((field) => (
          <input
            key={field}
            name={field}
            type={field === "amount" ? "number" : field === "date" ? "date" : "text"}
            placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
            value={form[field]}
            onChange={handleChange}
            required
            className="w-full p-3 mb-4 border rounded-lg focus:ring-2 focus:ring-blue-600 focus:outline-none"
          />
        ))}

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-lg text-lg hover:scale-105 transition"
        >
          Save Expense
        </button>
      </form>
    </div>
  );
};

export default AddExpense;
