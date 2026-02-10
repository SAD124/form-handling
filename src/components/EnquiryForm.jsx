// Crud + Toastify

import React, { useState, useEffect } from "react";
import { toast, ToastContainer } from "react-toastify";

const EnquiryForm = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    message: "",
    index: "",
  });

  const [userData, setUserData] = useState([]);

  // ===== Load Data from LocalStorage on Page Load =====
  useEffect(() => {
    const storedData = localStorage.getItem("enquiryData");
    if (storedData) {
      setUserData(JSON.parse(storedData));
    }
  }, []);

  // ===== Save Data to LocalStorage whenever userData changes =====
  useEffect(() => {
    localStorage.setItem("enquiryData", JSON.stringify(userData));
  }, [userData]);

  // ===== Get Input Value =====
  const getValue = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ===== Submit / Update Data =====
  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ Validation: Check for duplicate email or phone
    const isDuplicate = userData.some(
      (user, i) =>
        (user.email === formData.email || user.phone === formData.phone) &&
        i !== formData.index
    );

    if (isDuplicate) {
      toast.error("Email or phone number already exists!") 
    }

    if (formData.index === "") {
      // Add New Entry
      const newEntry = {
        id: userData.length + 1,
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        message: formData.message,
      };
      setUserData([...userData, newEntry]);
    } else {
      // Update Existing Entry
      const updatedData = [...userData];
      updatedData[formData.index] = {
        ...updatedData[formData.index],
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        message: formData.message,
      };
      setUserData(updatedData);
    }

    // Reset Form
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      message: "",
      index: "",
    });
  };

  // ===== Delete Entry =====
  const handleDelete = (index) => {
    const filteredData = userData.filter((_, i) => i !== index);
    setUserData(filteredData);
  };

  // ===== Edit Entry =====
  const handleEdit = (index) => {
    const currentData = userData[index];
    setFormData({ ...currentData, index });
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#4aacb1] to-[#1d4a6b] px-4 py-10">
        <ToastContainer/>
      {/* ===== Form Card ===== */}
      <div className="bg-white/20 backdrop-blur-md p-8 rounded-2xl shadow-lg w-full max-w-lg mb-10">
        <h2 className="text-3xl font-bold text-center text-white mb-6">
          📩 Enquiry Form
        </h2>

        <form className="space-y-5" onSubmit={handleSubmit}>
          {/* Full Name */}
          <div className="text-left">
            <label className="block text-white font-medium mb-2">Full Name</label>
            <input
              onChange={getValue}
              name="fullName"
              value={formData.fullName}
              type="text"
              placeholder="Enter your full name"
              required
              className="w-full px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#1d4a6b] text-gray-800"
            />
          </div>

          {/* Email */}
          <div className="text-left">
            <label className="block text-white font-medium mb-2">Email</label>
            <input
              name="email"
              value={formData.email}
              type="email"
              onChange={getValue}
              placeholder="Enter your email address"
              required
              className="w-full px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#1d4a6b] text-gray-800"
            />
          </div>

          {/* Phone */}
          <div className="text-left">
            <label className="block text-white font-medium mb-2">Phone</label>
            <input
              name="phone"
              value={formData.phone}
              type="tel"
              onChange={getValue}
              placeholder="Enter your phone number"
              required
              className="w-full px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#1d4a6b] text-gray-800"
            />
          </div>

          {/* Message */}
          <div className="text-left">
            <label className="block text-white font-medium mb-2">Message</label>
            <textarea
              name="message"
              value={formData.message}
              rows="4"
              onChange={getValue}
              placeholder="Write your message..."
              className="w-full px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#1d4a6b] text-gray-800 resize-none"
            ></textarea>
          </div>

          {/* Save / Update Button */}
          <div className="text-center pt-3">
            <button
              type="submit"
              className="w-full bg-[#1d4a6b] text-white py-2 rounded-md font-semibold hover:bg-[#163b56] transition-all duration-200"
            >
              {formData.index !== "" ? "Update Enquiry" : "Save Enquiry"}
            </button>
          </div>
        </form>
      </div>

      {/* ===== Data Table ===== */}
      {userData.length > 0 && (
        <div className="w-full max-w-5xl bg-white/20 backdrop-blur-md p-6 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-bold text-white mb-4">📋 Enquiry List</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white rounded-lg overflow-hidden">
              <thead className="bg-[#1d4a6b] text-white">
                <tr>
                  <th className="py-3 px-4 text-left">#</th>
                  <th className="py-3 px-4 text-left">Name</th>
                  <th className="py-3 px-4 text-left">Email</th>
                  <th className="py-3 px-4 text-left">Phone</th>
                  <th className="py-3 px-4 text-left">Message</th>
                  <th className="py-3 px-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {userData.map((user, index) => (
                  <tr
                    key={index}
                    className={`border-b hover:bg-gray-100 ${
                      index % 2 === 0 ? "bg-gray-50" : "bg-white"
                    }`}
                  >
                    <td className="py-3 px-4">{index + 1}</td>
                    <td className="py-3 px-4">{user.fullName}</td>
                    <td className="py-3 px-4">{user.email}</td>
                    <td className="py-3 px-4">{user.phone}</td>
                    <td className="py-3 px-4">{user.message}</td>
                    <td className="py-3 px-4 flex gap-2 justify-center">
                      <button
                        onClick={() => handleEdit(index)}
                        className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-md text-sm"
                      >
                        Update
                      </button>
                      <button
                        onClick={() => handleDelete(index)}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md text-sm"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default EnquiryForm;
