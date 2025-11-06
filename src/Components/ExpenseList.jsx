import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";

const ExpenseList = () => {
    const [expenses, setExpenses] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchExpenses = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const res = await axios.get("https://expensestrackingprojectbackend.onrender.com/expense_bp/expenses");
            setExpenses(res.data || []);
        } catch (err) {
            console.error(err);
            setError("Failed to load expenses.");
        } finally {
            setLoading(false);
        }
    }, []);

    const deleteExpense = async (id) => {
        if (!window.confirm("Are you sure you want to delete this expense?")) return;
        try {
            await axios.delete(`http://127.0.0.1:5000/expense_bp/expenses/${id}`);
            await fetchExpenses();
        } catch (err) {
            console.error(err);
            setError("Failed to delete expense.");
        }
    };

    useEffect(() => {
        fetchExpenses();
    }, [fetchExpenses]);

    return (
        <div className="p-8 bg-gradient-to-br from-indigo-50 to-blue-50 min-h-screen">
            <h2 className="text-4xl font-bold mb-8 text-center text-gray-800">All Expenses</h2>

            {loading && <p className="text-center text-gray-600">Loading...</p>}
            {error && <p className="text-center text-red-600">{error}</p>}

            {!loading && expenses.length === 0 && !error && (
                <p className="text-center text-gray-600">No expenses found.</p>
            )}

            {expenses.length > 0 && (
                <div className="overflow-x-auto">
                    <table className="min-w-full bg-white rounded-xl shadow-lg">
                        <thead className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
                            <tr>
                                <th className="py-3 px-6">Category</th>
                                <th className="py-3 px-6">Amount</th>
                                <th className="py-3 px-6">Note</th>
                                <th className="py-3 px-6">Date</th>
                                <th className="py-3 px-6">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {expenses.map((exp) => {
                                const id = exp.id || exp._id;
                                const date = exp.date ? new Date(exp.date).toLocaleDateString() : "";
                                return (
                                    <tr key={id} className="text-center border-b hover:bg-gray-50">
                                        <td className="py-3 px-6">{exp.category}</td>
                                        <td className="py-3 px-6 text-blue-700 font-semibold">₹{exp.amount}</td>
                                        <td className="py-3 px-6">{exp.note}</td>
                                        <td className="py-3 px-6">{date}</td>
                                        <td className="py-3 px-6">
                                            <button
                                                onClick={() => deleteExpense(id)}
                                                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default ExpenseList;