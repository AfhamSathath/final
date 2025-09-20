import React, { useEffect, useState } from "react";
import api from "../services/api";

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get("/admin/users");
        setUsers(data);
      } catch (err) {
        console.error(err);
      }
    })();
  }, []);

  return (
    <div>
      <h2 className="text-2xl mb-4">Admin Dashboard</h2>
      <div className="bg-white rounded shadow p-4">
        <h3 className="font-semibold mb-2">Registered users</h3>
        <ul>
          {users.map(u => <li key={u._id} className="py-1 border-b">{u.name} — {u.email} — {u.role}</li>)}
        </ul>
      </div>
    </div>
  );
}
