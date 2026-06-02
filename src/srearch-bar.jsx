import React, { useState } from "react";
import "./search-bar.css"; // here i am importing external CSS file

// Example dataset of articles some dummy data
const articles = [
  { title: "Understanding the difference between grid-template and grid-auto", date: "Oct 09, 2018" },
  { title: "Recreating the GitHub Contribution Graph with CSS Grid Layout", date: "Nov 12, 2019" },
  { title: "CSS Grid vs Flexbox: When to Use Which", date: "Jan 05, 2020" },
];

const Search = () => {
  // State to track the search query
  const [query, setQuery] = useState("");

  // Filter articles based on query (case-insensitive)
  const filtered = articles.filter(a =>
    a.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="search-container">
      {/* Heading above the search box */}
      <h2>Search</h2>

      {/* Search input field */}
      <input
        type="text"
        placeholder="Type a keyword..."
        value={query}
        onChange={(e) => setQuery(e.target.value)} // Update state on input change
      />

      {/* Show results count only when user types something */}
      <p className="results-count">
        {query && `${filtered.length} posts were found.`}
      </p>

      {/* Render filtered articles */}
      <ul className="results-list">
        {filtered.map((a, i) => (
          <li key={i}>
            <h3>
              {/* Highlight matching query inside the title */}
              {a.title.split(new RegExp(`(${query})`, "gi")).map((part, idx) =>
                part.toLowerCase() === query.toLowerCase() ? (
                  <span key={idx} className="highlight">{part}</span>
                ) : (
                  part
                )
              )}
            </h3>
            {/* Display article date */}
            <small>{a.date}</small>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Search;