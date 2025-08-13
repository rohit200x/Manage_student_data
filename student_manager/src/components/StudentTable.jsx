import React from "react";

const StudentTable = ({ students, handleEdit, handleDelete, darkMode }) => {
  if (students.length === 0) {
    return <p className={darkMode ? "dark" : ""}>No students found.</p>;
  }

  return (
    <div className={`student-table-container ${darkMode ? "dark" : ""}`}>
      <h2>Student Records</h2>
      <table className={`student-table ${darkMode ? "dark" : ""}`}>
        <thead>
          <tr>
            <th>Roll Number</th>
            <th>Name</th>
            <th>Department</th>
            <th>Year</th>
            <th>CGPA</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.rollNumber}</td>
              <td>{student.name}</td>
              <td>{student.department}</td>
              <td>{student.year}</td>
              <td>{student.cgpa}</td>
              <td className="actions">
                <button
                  onClick={() => handleEdit(student)}
                  className={`edit-button ${darkMode ? "dark" : ""}`}
                  aria-label={`Edit ${student.name}`}
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(student.id)}
                  className={`delete-button ${darkMode ? "dark" : ""}`}
                  aria-label={`Delete ${student.name}`}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentTable;
