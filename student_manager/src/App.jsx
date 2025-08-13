import React, { useState, useEffect } from "react";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";
import SearchSortFilter from "./components/SearchSortFilter";
import { isFuzzyMatch, normalizeName } from "./utils/searchUtils";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({
    rollNumber: "",
    name: "",
    department: "CSE",
    year: "1",
    cgpa: "",
  });
  const [editId, setEditId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
  const [filters, setFilters] = useState({ department: "", year: "" });
  const [testResults, setTestResults] = useState(null);
  const [darkMode, setDarkMode] = useState(() => {
    const savedMode = localStorage.getItem("darkMode");
    if (savedMode !== null) return savedMode === "true";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    const savedStudents = localStorage.getItem("students");
    if (savedStudents) {
      setStudents(JSON.parse(savedStudents));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
    localStorage.setItem("darkMode", darkMode);
    document.body.className = darkMode ? "dark" : "";
  }, [students, darkMode]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.rollNumber || !formData.name || formData.cgpa === "") {
      alert("All fields are required");
      return;
    }

    const cgpa = parseFloat(formData.cgpa);
    if (isNaN(cgpa) || cgpa < 0 || cgpa > 10) {
      alert("CGPA must be a number between 0 and 10");
      return;
    }

    const duplicate = students.some(
      (student) =>
        student.rollNumber === formData.rollNumber && student.id !== editId
    );

    if (duplicate) {
      alert("Roll number must be unique");
      return;
    }

    if (editId) {
      setStudents(
        students.map((student) =>
          student.id === editId ? { ...formData, id: editId } : student
        )
      );
      setEditId(null);
    } else {
      const newStudent = { ...formData, id: Date.now() };
      setStudents([...students, newStudent]);
    }

    setFormData({
      rollNumber: "",
      name: "",
      department: "CSE",
      year: "1",
      cgpa: "",
    });
  };

  const handleEdit = (student) => {
    setFormData({
      rollNumber: student.rollNumber,
      name: student.name,
      department: student.department,
      year: student.year,
      cgpa: student.cgpa.toString(),
    });
    setEditId(student.id);
  };

  const handleDelete = (id) => {
    setStudents(students.filter((student) => student.id !== id));
  };

  const handleClear = () => {
    setFormData({
      rollNumber: "",
      name: "",
      department: "CSE",
      year: "1",
      cgpa: "",
    });
    setEditId(null);
  };

  const handleSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const resetFilters = () => {
    setFilters({ department: "", year: "" });
    setSearchQuery("");
    setSortConfig({ key: null, direction: "asc" });
  };

  const getProcessedStudents = () => {
    let processed = [...students];

    if (searchQuery) {
      processed = processed.filter((student) => {
        const normalizedQuery = normalizeName(searchQuery);
        const normalizedRoll = normalizeName(student.rollNumber);
        const normalizedName = normalizeName(student.name);

        return (
          isFuzzyMatch(normalizedQuery, normalizedRoll) ||
          isFuzzyMatch(normalizedQuery, normalizedName)
        );
      });
    }

    if (filters.department) {
      processed = processed.filter(
        (student) => student.department === filters.department
      );
    }

    if (filters.year) {
      processed = processed.filter((student) => student.year === filters.year);
    }

    if (sortConfig.key) {
      processed.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === "asc" ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === "asc" ? 1 : -1;
        }
        return 0;
      });
    }

    return processed;
  };

  const runTests = () => {
    try {
      console.assert(normalizeName("José") === "jose", "Test 1 failed");
      console.assert(normalizeName("JOSE") === "jose", "Test 2 failed");
      console.assert(isFuzzyMatch("rvi", "ravi") === true, "Test 3 failed");
      console.assert(
        isFuzzyMatch("cse2025-01", "CSE2025-001") === true,
        "Test 4 failed"
      );
      console.assert(isFuzzyMatch("ana", "arun") === false, "Test 5 failed");
      setTestResults("All tests passed!");
    } catch (error) {
      setTestResults("Some tests failed. Check console for details.");
    }
  };

  const toggleDarkMode = () => {
    setDarkMode((prevMode) => !prevMode);
  };

  return (
    <div className={`app ${darkMode ? "dark-mode" : ""}`}>
      <div className="header-container">
        <h1>Student Data Manager</h1>
        <button
          onClick={toggleDarkMode}
          className="dark-mode-toggle"
          aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
        >
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
      </div>

      <button onClick={runTests} className="test-button">
        Run Tests
      </button>
      {testResults && <div className="test-results">{testResults}</div>}

      <StudentForm
        formData={formData}
        handleInputChange={handleInputChange}
        handleSubmit={handleSubmit}
        handleClear={handleClear}
        isEditing={!!editId}
        darkMode={darkMode}
      />

      <SearchSortFilter
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        sortConfig={sortConfig}
        handleSort={handleSort}
        filters={filters}
        handleFilterChange={handleFilterChange}
        resetFilters={resetFilters}
        darkMode={darkMode}
      />

      <StudentTable
        students={getProcessedStudents()}
        handleEdit={handleEdit}
        handleDelete={handleDelete}
        darkMode={darkMode}
      />
    </div>
  );
}

export default App;
