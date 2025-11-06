import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Legend,
} from "recharts";

const Dashboard = () => {
  const [expenses, setExpenses] = useState([]);

  const fetchExpenses = async () => {
    try {
      const res = await axios.get("https://expensestrackingprojectbackend.onrender.com/expense_bp/expenses");
      setExpenses(res.data);
    } catch (error) {
      console.error("Error fetching expenses:", error);
    }
  };

  useEffect(() => {
    fetchExpenses();
    const interval = setInterval(fetchExpenses, 5000); // refresh every 5s
    return () => clearInterval(interval);
  }, []);

  const total = expenses.reduce((sum, e) => sum + parseFloat(e.amount || 0), 0);
  const categoryTotals = expenses.reduce((acc, exp) => {
    acc[exp.category] = (acc[exp.category] || 0) + parseFloat(exp.amount || 0);
    return acc;
  }, {});

  const totalCategories = Object.keys(categoryTotals).length;
  const latestExpense =
    expenses.length > 0 ? expenses[expenses.length - 1].category : "N/A";

  // 🔹 Prepare data for bar chart
  const barData = Object.entries(categoryTotals).map(([category, amount]) => ({
    category,
    amount,
  }));

  // 🔹 Prepare data for line chart (date-based trend)
  const lineData = expenses.map((e) => ({
    date: e.date,
    amount: parseFloat(e.amount || 0),
  }));

  return (
    <div className="p-8 bg-gradient-to-br from-indigo-100 to-blue-50 min-h-screen">
      <h2 className="text-4xl font-extrabold mb-10 text-center text-gray-800 drop-shadow-sm">
        Dashboard Overview 📊
      </h2>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-6 rounded-2xl shadow-md text-center transform hover:scale-105 transition">
          <h3 className="text-lg font-medium">💰 Total Spent</h3>
          <p className="text-3xl font-bold mt-2">₹{total.toFixed(2)}</p>
        </div>

        <div className="bg-gradient-to-r from-teal-400 to-green-500 text-white p-6 rounded-2xl shadow-md text-center transform hover:scale-105 transition">
          <h3 className="text-lg font-medium">📂 Categories</h3>
          <p className="text-3xl font-bold mt-2">{totalCategories}</p>
        </div>

        <div className="bg-gradient-to-r from-pink-500 to-purple-500 text-white p-6 rounded-2xl shadow-md text-center transform hover:scale-105 transition">
          <h3 className="text-lg font-medium">🕒 Latest Expense</h3>
          <p className="text-2xl font-semibold mt-2">{latestExpense}</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Bar Chart */}
        <div className="bg-white p-6 rounded-2xl shadow-md border">
          <h3 className="text-xl font-bold mb-4 text-center text-indigo-700">
            Category-wise Spending
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="amount" fill="#4f46e5" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Line Chart */}
        <div className="bg-white p-6 rounded-2xl shadow-md border">
          <h3 className="text-xl font-bold mb-4 text-center text-indigo-700">
            Spending Trend Over Time
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="amount" stroke="#2563eb" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
