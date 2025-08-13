import React from "react";

const StudentForm = ({
  formData,
  handleInputChange,
  handleSubmit,
  handleClear,
  isEditing,
  darkMode,
}) => {
  const departments = ["CSE", "ECE", "ME", "CE", "EE"];
  const years = ["1", "2", "3", "4"];

  return (
    <form
      onSubmit={handleSubmit}
      className={`student-form ${darkMode ? "dark" : ""}`}
    >
      <h2>{isEditing ? "Edit Student" : "Add Student"}</h2>

      <div className="form-group">
        <label htmlFor="rollNumber">Roll Number:</label>
        <input
          type="text"
          id="rollNumber"
          name="rollNumber"
          value={formData.rollNumber}
          onChange={handleInputChange}
          required
          className={darkMode ? "dark" : ""}
        />
      </div>

      <div className="form-group">
        <label htmlFor="name">Name:</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleInputChange}
          required
          className={darkMode ? "dark" : ""}
        />
      </div>

      <div className="form-group">
        <label htmlFor="department">Department:</label>
        <select
          id="department"
          name="department"
          value={formData.department}
          onChange={handleInputChange}
          required
          className={darkMode ? "dark" : ""}
        >
          {departments.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="year">Year:</label>
        <select
          id="year"
          name="year"
          value={formData.year}
          onChange={handleInputChange}
          required
          className={darkMode ? "dark" : ""}
        >
          {years.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="cgpa">CGPA (0-10):</label>
        <input
          type="number"
          id="cgpa"
          name="cgpa"
          min="0"
          max="10"
          step="0.01"
          value={formData.cgpa}
          onChange={handleInputChange}
          required
          className={darkMode ? "dark" : ""}
        />
      </div>

      <div className="form-actions">
        <button
          type="submit"
          className={`save-button ${darkMode ? "dark" : ""}`}
        >
          {isEditing ? "Update" : "Save"}
        </button>
        <button
          type="button"
          onClick={handleClear}
          className={`clear-button ${darkMode ? "dark" : ""}`}
        >
          Clear
        </button>
      </div>
    </form>
  );
};

export default StudentForm;
