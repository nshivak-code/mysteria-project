function CategoryFilter(
  { onCategoryChange }) {

  return (

    <select
      onChange={(e) =>
       onCategoryChange(
         e.target.value
       )
      }
    >

      <option value="">
        All Categories
      </option>

      <option value="MYSTERY">
        Mystery
      </option>

      <option value="ANCIENT_HISTORY">
        Ancient History
      </option>

      <option value="LOST_CIVILIZATION">
        Lost Civilization
      </option>

      <option value="SPACE">
        Space
      </option>

      <option value="OCEAN">
        Ocean
      </option>

      <option value="ARCHAEOLOGY">
        Archaeology
      </option>

      <option value="UNSOLVED_EVENT">
        Unsolved Event
      </option>

      <option value="FORGOTTEN_PLACE">
        Forgotten Place
      </option>

    </select>

  );
}

export default CategoryFilter;