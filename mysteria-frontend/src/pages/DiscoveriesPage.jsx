import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import CategoryFilter
  from "../components/CategoryFilter";
import DiscoveryCard
  from "../components/DiscoveryCard";

import SearchBar
  from "../components/SearchBar";

import {
  getAllDiscoveries,
  searchDiscovery,
  getByCategory
}
  from "../services/discoveryService";



function DiscoveriesPage() {
  const [category, setCategory] = useState("ALL");
  const [discoveries,
    setDiscoveries]
    = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {

    loadDiscoveries();

  }, []);

  const loadDiscoveries = () => {

    getAllDiscoveries()
      .then(response =>
        setDiscoveries(
          response.data
        ));
  };

  const handleSearch =
    (keyword) => {

      searchDiscovery(keyword)
        .then(response =>
          setDiscoveries(
            response.data
          ));
    };

  const handleCategoryChange =
    (category) => {

      if (!category) {

        loadDiscoveries();
        return;
      }

      getByCategory(category)
        .then(response =>
          setDiscoveries(
            response.data
          ));
    };

  const filteredDiscoveries = discoveries.filter(discovery => {

    const matchesSearch =
      discovery.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

    const matchesCategory =
      category === "ALL" ||
      discovery.category === category;

    return matchesSearch && matchesCategory;
  });

  return (

    <div>

      <h2>
        Discoveries
      </h2>

      {/* <SearchBar
        onSearch={handleSearch}
      /> */}
      <input
        type="text"
        placeholder="Search discoveries..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <CategoryFilter
        onCategoryChange={
          handleCategoryChange
        }
      />

      <div className="discoveries-grid">
        {filteredDiscoveries.map((discovery) => (
          <div className="discovery-card" key={discovery.id}>

            <img
              src={
                discovery.imageUrl
                  ? discovery.imageUrl
                  : "https://via.placeholder.com/400x250"
              }
              alt={discovery.title}
            />

            <h3>{discovery.title}</h3>

            <div className="badges">
              <span className="category">
                {discovery.category}
              </span>

              <span className="status">
                {discovery.status}
              </span>
            </div>

            <p>{discovery.summary}</p>

            <Link
              className="read-more-btn"
              to={`/discoveries/${discovery.id}`}
            >
              Read More
            </Link>

          </div>
        ))}
      </div>

    </div>

  );
}

export default DiscoveriesPage;