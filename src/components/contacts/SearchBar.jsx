import React, { useState, useCallback } from "react";
import { Search, X } from "lucide-react";
import { debounce } from "../../utils/helpers";
import { motion } from "framer-motion";

export const SearchBar = ({ onSearch, placeholder = "Search contacts..." }) => {
  const [value, setValue] = useState("");

  const debouncedSearch = useCallback(
    debounce((searchValue) => {
      onSearch(searchValue);
    }, 300),
    [onSearch],
  );

  const handleChange = (e) => {
    const newValue = e.target.value;
    setValue(newValue);
    debouncedSearch(newValue);
  };

  const handleClear = () => {
    setValue("");
    onSearch("");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative"
    >
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
        <input
          type="text"
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          className="input-field pl-10 pr-10"
        />
        {value && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={handleClear}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded"
          >
            <X className="w-4 h-4 text-slate-400" />
          </motion.button>
        )}
      </div>
    </motion.div>
  );
};

export default SearchBar;
