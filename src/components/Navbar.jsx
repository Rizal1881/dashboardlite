import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="bg-white shadow-md px-6 py-3 flex justify-between items-center">
      <h1 className="font-bold text-lg">Dashboard Lite</h1>
      <div className="flex gap-4">
        <Link to="/dashboard" className="hover:text-blue-600">Dashboard</Link>
        <Link to="/users" className="hover:text-blue-600">Users</Link>
        <button onClick={logout} className="text-red-500">Logout</button>
      </div>
    </nav>
  );
}
