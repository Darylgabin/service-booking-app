import React from 'react';
import { useParams, Link } from 'react-router-dom';

function ProviderProfile() {
  const { id } = useParams();

  return (
    <div>
      <h2>Provider Profile - Service #{id}</h2>
      <p>Ratings: ★★★★☆</p>
      <p>Available hours: 8AM - 6PM</p>
      <p>Price: from 5,000 FCFA</p>
      <Link to={`/book/${id}`}>
        <button>Book Now</button>
      </Link>
    </div>
  );
}

export default ProviderProfile;
