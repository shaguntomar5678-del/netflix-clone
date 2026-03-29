import { useState } from "react";

function Navbar({ setSearch }) {
  const [input, setInput] = useState("");

  const handleSearch = (e) => {
    setInput(e.target.value);
    setSearch(e.target.value);
  };

  return (
    <div className="navbar">
      <h1 className="logo">NETFLIX</h1>

      <div className="nav-links">
        <span>Home</span>
        <span>TV Shows</span>
        <span>Movies</span>
      </div>

      <input
        type="text"
        placeholder="Search..."
        value={input}
        onChange={handleSearch}
        className="search"
      />
    </div>
  );
}

export default Navbar;