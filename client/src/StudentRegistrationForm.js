import React, { useState } from "react";
import axios from "axios";
import "./App.css";

export default function StudentRegistrationForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    gender: "",
    
    courses: [],
  });
  const [file, setFile] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === "checkbox") {
      let updatedCourses = [...formData.courses];
      if (checked) updatedCourses.push(value);
      else updatedCourses = updatedCourses.filter((c) => c !== value);
      setFormData({ ...formData, courses: updatedCourses });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const submitData = new FormData();
    Object.keys(formData).forEach((key) => {
      if (Array.isArray(formData[key])) {
        formData[key].forEach((val) => submitData.append(`${key}[]`, val));
      } else {
        submitData.append(key, formData[key]);
      }
    });
    if (file) submitData.append("document", file);

    try {
      await axios.post("http://localhost:5000/register", submitData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("✅ Student Registered Successfully!");
      setFormData({ name: "", email: "", age: "", gender: "", courses: [] });
      setFile(null);
    } catch (err) {
      alert("❌ Error registering student");
      console.error(err);
    }
  };

  return (
    <div className="form-container">
      <h2>Student Registration</h2>
      <form onSubmit={handleSubmit}>
        <label>Name:</label>
        <input name="name" value={formData.name} onChange={handleChange} required />

        <label>Email:</label>
        <input type="email" name="email" value={formData.email} onChange={handleChange} required />

        <label>Age:</label>
        <input type="number" name="age" value={formData.age} onChange={handleChange} required />

        <label>Gender:</label>
        <select name="gender" value={formData.gender} onChange={handleChange} required>
          <option value="">Select gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>
    

       <label>Courses:</label>
<div className="courses-group">
  <label><input type="checkbox" name="courses" value="Math" onChange={handleChange} /> Math</label>
  <label><input type="checkbox" name="courses" value="Science" onChange={handleChange} /> Science</label>
  <label><input type="checkbox" name="courses" value="English" onChange={handleChange} /> English</label>
</div>


        <label>Upload Document:</label>
        <input type="file" name="document" onChange={handleFileChange} accept=".pdf,.jpg,.png" required />

        <button type="submit">Register</button>
      </form>
    </div>
    
  );
  
}
