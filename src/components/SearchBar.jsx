import "./Searchbar.css";

function SearchBar() {
  return (
    <div className="searchbar-wrapper">
      <div className="searchbar-box">
        <span className="searchbar-icon">🔍</span>
        <input
          type="text"
          className="searchbar-input"
          placeholder="Search products..."
        />
      </div>
    </div>
  );
}

export default SearchBar;