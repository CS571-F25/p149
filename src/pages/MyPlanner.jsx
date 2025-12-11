import { Container, Alert } from 'react-bootstrap';
import { useState, useEffect } from 'react';
import PlannerItem from '../components/PlannerItem';

function MyPlanner() {
  const [savedLocations, setSavedLocations] = useState([]);

  // Load saved locations from localStorage when page first loads, lets users come back later and still see their saved spots
  useEffect(() => {
    const saved = localStorage.getItem('myPlanner');
    if (saved) {
      setSavedLocations(JSON.parse(saved));
    }
  }, []);

  const removeLocation = (id) => {
    // Filter out the location with the matching id 
    const updated = savedLocations.filter(loc => loc.id !== id);
    setSavedLocations(updated);
    // Update localStorage so the change persists 
    localStorage.setItem('myPlanner', JSON.stringify(updated));
  };

  return (
    <Container className="my-5">
      <h1 className="mb-4">My Planner</h1>
      <p className="lead mb-4">
        Your saved London destinations. Start planning your perfect trip!
      </p>

      {savedLocations.length === 0 ? (
        <Alert variant="info">
          You haven't added any locations yet. Visit the Destinations page to start planning!
        </Alert>
      ) : (
        <>
          <p className="text-muted mb-3">
            {savedLocations.length} location{savedLocations.length !== 1 ? 's' : ''} saved
          </p>
          {savedLocations.map(location => (
            <PlannerItem 
              key={location.id} 
              location={location} 
              onRemove={removeLocation}
            />
          ))}
        </>
      )}
    </Container>
  );
}

export default MyPlanner;