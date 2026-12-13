import { useParams }
from "react-router-dom";

import { useState,
         useEffect }
from "react";

import {
 getDiscoveryById
}
from "../services/discoveryService";

function DiscoveryDetailPage() {

 const { id } = useParams();

 const [discovery,
        setDiscovery]
        = useState(null);

 useEffect(() => {

   getDiscoveryById(id)
   .then(response =>
      setDiscovery(
        response.data
      ));

 }, [id]);

 if(!discovery)
   return <div>Loading...</div>;

 return (

  <div>

   <h1>
    {discovery.title}
   </h1>

   {/* <h3>
    {discovery.category}
   </h3> */}
   <div className="detail-badges">
    <span className="category-badge">
        {discovery.category}
    </span>

    <span className="status-badge">
        {discovery.status}
    </span>
</div>
<img
    src={discovery.imageUrl}
    alt={discovery.title}
    className="detail-image"
/>
   <p>
    {discovery.details}
   </p>
   

  </div>
 );
}

export default DiscoveryDetailPage; 