export default function UserModal({ user, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl shadow-lg w-80">
        <h2 className="text-xl font-bold mb-2">{user.name}</h2>
        <p>Email: {user.email}</p>
        <p>Phone: {user.phone}</p>
        <p>Company: {user.company.name}</p>
        <button
          onClick={onClose}
          className="mt-4 bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600"
        >
          Close
        </button>
      </div>
    </div>
  );
}
