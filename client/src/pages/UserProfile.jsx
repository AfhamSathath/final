import { useAuth } from "../context/AuthContext";

export default function UserProfile() {
  const { user } = useAuth();

  return (
    <div className="bg-white p-6 rounded shadow max-w-md">
      <h2 className="text-xl mb-2">Profile</h2>
      <div><strong>Name:</strong> {user?.name}</div>
      <div><strong>Email:</strong> {user?.email}</div>
      <div><strong>Role:</strong> {user?.role}</div>
    </div>
  );
}
