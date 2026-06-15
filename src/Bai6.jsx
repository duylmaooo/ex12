import { useState } from "react";

const items = ["Apple", "Banana", "Cherry", "Durian", "Elderberry", "Fig", "Grape", "Mango"];

function SearchFilter() {
  const [query, setQuery] = useState("");

  const filtered = items.filter((item) =>
    item.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div style={{ padding: "24px", maxWidth: "400px" }}>
      <input
        type="text"
        placeholder="Search..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{
          width: "100%",
          padding: "8px 12px",
          borderRadius: "6px",
          border: "1px solid #ccc",
          fontSize: "15px",
          marginBottom: "12px",
        }}
      />

      {filtered.length === 0 ? (
        <p style={{ color: "#aaa" }}>No results found.</p>
      ) : (
        filtered.map((item, index) => (
          <div
            key={index}
            style={{
              padding: "10px 14px",
              marginBottom: "6px",
              borderRadius: "6px",
              border: "1px solid #eee",
              backgroundColor: "#f9f9f9",
            }}
          >
            {item}
          </div>
        ))
      )}
    </div>
  );
}

export default SearchFilter;