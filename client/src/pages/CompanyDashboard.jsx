import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

export default function CompanyDashboard() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const { user } = useAuth(); // 👈 get logged-in user from context
  const navigate = useNavigate();

  // Redirect if not company
  useEffect(() => {
    if (!user) {
      navigate("/login"); // not logged in
    } else if (user.role !== "company") {
      navigate("/"); // logged in but not company
    }
  }, [user, navigate]);

  const submitJob = async (e) => {
    e.preventDefault();
    try {
      await api.post("/jobs", { title, description });
      alert("Job created");
      setTitle("");
      setDescription("");
    } catch (err) {
      alert(err?.response?.data?.message || "Error creating job");
    }
  };

  return (
    <div>
      <h2 className="text-2xl mb-4">Company Dashboard</h2>

      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-semibold">Post a Job</h3>
        <form onSubmit={submitJob} className="space-y-2 mt-3">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Job Title"
            className="w-full border p-2 rounded"
          />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Job Description"
            className="w-full border p-2 rounded"
          />
          <button className="bg-blue-600 text-white py-2 px-4 rounded">
            Post Job
          </button>
        </form>
      </div>
    </div>
  );
}
