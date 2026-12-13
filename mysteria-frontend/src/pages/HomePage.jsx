import { useEffect, useState }
from "react";

import {
  getRandomDiscovery
} from "../services/discoveryService";

import { Link }
from "react-router-dom";

function HomePage() {

  const [discovery, setDiscovery]
    = useState(null);

  useEffect(() => {

    getRandomDiscovery()
      .then(res =>
        setDiscovery(res.data));

  }, []);

  return (

    <div>

      <h1>🌌 Mysteria</h1>
      <Link to="/discoveries">
  Explore Discoveries
</Link>

      <h2>
        Discovery Of The Day
      </h2>

      {discovery && (

        <div>

          <h3>
            {discovery.title}
          </h3>

          <p>
            {discovery.summary}
          </p>

        </div>

      )}

    </div>
  );
}

export default HomePage;