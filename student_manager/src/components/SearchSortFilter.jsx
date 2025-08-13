import React from "react";

const SearchSortFilter = ({
  searchQuery,
  setSearchQuery,
  sortConfig,
  handleSort,
  filters,
  handleFilterChange,
  resetFilters,
  darkMode,
}) => {
  const departments = ["", "CSE", "ECE", "ME", "CE", "EE"];
  const years = ["", "1", "2", "3", "4"];

  return (
    <div className={`search-sort-filter ${darkMode ? "dark" : ""}`}>
      <h2>Search & Filter</h2>

      <div className="search-box">
        <label htmlFor="search">Search (Roll or Name):</label>
        <input
          type="text"
          id="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search students..."
          className={darkMode ? "dark" : ""}
        />
      </div>

      <div className="sort-options">
        <span>Sort by:</span>
        <button
          onClick={() => handleSort("name")}
          className={`${sortConfig.key === "name" ? "active" : ""} ${
            darkMode ? "dark" : ""
          }`}
        >
          Name{" "}
          {sortConfig.key === "name" &&
            (sortConfig.direction === "asc" ? "↑" : "↓")}
        </button>
        <button
          onClick={() => handleSort("cgpa")}
          className={`${sortConfig.key === "cgpa" ? "active" : ""} ${
            darkMode ? "dark" : ""
          }`}
        >
          CGPA{" "}
          {sortConfig.key === "cgpa" &&
            (sortConfig.direction === "asc" ? "↑" : "↓")}
        </button>
      </div>

      <div className="filter-options">
        <label htmlFor="department">Department:</label>
        <select
          id="department"
          name="department"
          value={filters.department}
          onChange={handleFilterChange}
          className={darkMode ? "dark" : ""}
        >
          {departments.map((dept) => (
            <option key={dept} value={dept}>
              {dept || "All Departments"}
            </option>
          ))}
        </select>

        <label htmlFor="year">Year:</label>
        <select
          id="year"
          name="year"
          value={filters.year}
          onChange={handleFilterChange}
          className={darkMode ? "dark" : ""}
        >
          {years.map((year) => (
            <option key={year} value={year}>
              {year || "All Years"}
            </option>
          ))}
        </select>

        <button
          onClick={resetFilters}
          className={`reset-filters ${darkMode ? "dark" : ""}`}
        >
          Reset Filters
        </button>
      </div>
    </div>
  );
};

export default SearchSortFilter;
