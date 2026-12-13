import { Link }
from "react-router-dom";

function DiscoveryCard({ discovery }) {

  return (

    <div>

      <h3>
        {discovery.title}
      </h3>

      <p>
        {discovery.summary}
      </p>

      <Link
        to={`/discoveries/${discovery.id}`}
      >
        Read More
      </Link>

    </div>
  );
}

export default DiscoveryCard;