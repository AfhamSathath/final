import React, { useState } from "react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("user");
  const [companyReg, setCompanyReg] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [location, setLocation] = useState("");
  const [error, setError] = useState("");
  const [passwordStrength, setPasswordStrength] = useState({ label: "", color: "" });
  const [showPassword, setShowPassword] = useState(false); // NEW STATE
  const [showConfirmPassword, setShowConfirmPassword] = useState(false); // NEW STATE

  const { login } = useAuth();
  const navigate = useNavigate();

  const sriLankaRegEx = /^(?:[A-Z]{1,3}\d{6,9}|\d{5,7})$/;

  const evaluatePasswordStrength = (pw) => {
    if (pw.length < 8) return { label: "Too short", color: "red" };
    else if (/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(pw))
      return { label: "Strong", color: "green" };
    else if (/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(pw)) return { label: "Medium", color: "orange" };
    else return { label: "Weak", color: "red" };
  };

  const generateStrongPassword = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@$!%*?&";
    let strongPw = "";
    for (let i = 0; i < 12; i++) strongPw += chars.charAt(Math.floor(Math.random() * chars.length));
    return strongPw;
  };

  const handlePasswordChange = (value) => {
    setPassword(value);
    setPasswordStrength(evaluatePasswordStrength(value));
  };

  const submit = async (e) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (passwordStrength.label !== "Strong") {
      const suggested = generateStrongPassword();
      setError(`Please use a stronger password. Suggested: ${suggested}`);
      return;
    }

    if (role === "company" && !sriLankaRegEx.test(companyReg)) {
      setError("Invalid Sri Lankan company registration number format");
      return;
    }

    try {
      const payload =
        role === "company"
          ? { name, email, password, role, companyReg, contactNumber, location }
          : { name, email, password, role };

      const { data } = await api.post("/auth/register", payload);
      login(data);

      navigate(role === "company" ? "/company-dashboard" : "/");
    } catch (err) {
      setError(err?.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Register</h2>
      {error && <div className="text-red-600 mb-3">{error}</div>}

      <form onSubmit={submit} className="space-y-3">
        <label className="block">
          <span className="text-sm">Role</span>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full border p-2 rounded mt-1"
          >
            <option value="user">User</option>
            <option value="company">Company</option>
          </select>
        </label>

        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Full name"
          className="w-full border p-2 rounded"
        />
        <input
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          type="email"
          className="w-full border p-2 rounded"
        />

        {role === "company" && (
          <>
            <input
              required
              value={companyReg}
              onChange={(e) => setCompanyReg(e.target.value.toUpperCase())}
              placeholder="Company Registration Number (e.g., PV123456789)"
              className="w-full border p-2 rounded"
            />
            <input
              required
              value={contactNumber}
              onChange={(e) => setContactNumber(e.target.value)}
              placeholder="Contact Number"
              type="tel"
              className="w-full border p-2 rounded"
            />
            <input
              required
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Company Location"
              className="w-full border p-2 rounded"
            />
          </>
        )}

        {/* Password field with show/hide toggle */}
        <div className="relative">
          <input
            required
            value={password}
            onChange={(e) => handlePasswordChange(e.target.value)}
            placeholder="Password"
            type={showPassword ? "text" : "password"}
            className="w-full border p-2 rounded"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-2 top-2 text-sm text-gray-600"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>

        {/* Password strength meter */}
        {password && (
          <div className="w-full h-2 rounded bg-gray-300 mt-1">
            <div
              className="h-2 rounded"
              style={{
                width:
                  passwordStrength.label === "Too short"
                    ? "25%"
                    : passwordStrength.label === "Weak"
                    ? "50%"
                    : passwordStrength.label === "Medium"
                    ? "75%"
                    : "100%",
                backgroundColor: passwordStrength.color,
              }}
            ></div>
          </div>
        )}
        {password && (
          <p
            className={`text-sm mt-1 ${
              passwordStrength.color === "green" ? "text-green-600" : "text-red-600"
            }`}
          >
            {passwordStrength.label}
          </p>
        )}

        {/* Confirm password field with show/hide */}
        <div className="relative">
          <input
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm Password"
            type={showConfirmPassword ? "text" : "password"}
            className="w-full border p-2 rounded"
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-2 top-2 text-sm text-gray-600"
          >
            {showConfirmPassword ? "Hide" : "Show"}
          </button>
        </div>

        <button className="w-full bg-green-600 text-white py-2 rounded">
          Create account
        </button>
      </form>
    </div>
  );
}
