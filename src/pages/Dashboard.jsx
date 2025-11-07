import { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/users").then((res) => {
      setUsers(res.data);
    });
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-4 shadow rounded-xl">
          <p className="text-gray-500">Total Users</p>
          <p className="text-3xl font-semibold">{users.length}</p>
        </div>
        <div className="bg-white p-4 shadow rounded-xl">
          <p className="text-gray-500">Active Members</p>
          <p className="text-3xl font-semibold">8</p>
        </div>
        <div className="bg-white p-4 shadow rounded-xl">
          <p className="text-gray-500">Total Projects</p>
          <p className="text-3xl font-semibold">12</p>
        </div>
      </div>
    </div>
  );
}
