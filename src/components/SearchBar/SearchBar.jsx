
import { Search } from "lucide-react";
import "./SearchBar.css";

function SearchBar({ value, onChange, placeholder = "Search events..." }) {
  return (
    <div className="search-bar">
      <Search size={19} />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}

export default SearchBar;
