import { useState } from "react";

function SearchBar({ onSearch }) {

  const [keyword, setKeyword] = useState("");

  const handleSearch = () => {

    if (!keyword.trim()) {
      return;
    }

    onSearch(keyword);
  };

  return (
    <div>

      <input
        type="text"
        placeholder="Search discoveries..."
        value={keyword}
        onChange={(e) =>
          setKeyword(e.target.value)
        }
      />

      <button onClick={handleSearch}>
        Search
      </button>

    </div>
  );
}

export default SearchBar;