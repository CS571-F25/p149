import { Card, Button, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

function LocationCard({ location }) {
  const [isSaved, setIsSaved] = useState(false);

  // Check if location is already saved
  useEffect(() => {
    const saved = localStorage.getItem('myPlanner');
    if (saved) {
      const savedLocations = JSON.parse(saved);
      setIsSaved(savedLocations.some(loc => loc.id === location.id));
    }
  }, [location.id]);

  const handleAddToPlanner = () => {
    // Get the current saved locations 
    const saved = localStorage.getItem('myPlanner');
    let savedLocations = saved ? JSON.parse(saved) : [];
    
    if (isSaved) {
      // If already saved, remove from planner
      savedLocations = savedLocations.filter(loc => loc.id !== location.id);
      setIsSaved(false);
    } else {
      // If not savedd, add to planner
      savedLocations.push(location);
      setIsSaved(true);
    }
    
    // Save updated array to localStorage 
    localStorage.setItem('myPlanner', JSON.stringify(savedLocations));
  };

  return (
    <Card className="h-100 shadow-sm">
      <Card.Img 
        variant="top" 
        src={location.image} 
        alt={`Photo of ${location.name} in ${location.area}, London`}
        style={{ height: '200px', objectFit: 'cover' }}
      />
      <Card.Body className="d-flex flex-column">
        <Card.Title>{location.name}</Card.Title>
        <Card.Text className="text-muted small mb-2">
          {location.area}
        </Card.Text>
        <Card.Text className="flex-grow-1">
          {location.shortDescription}
        </Card.Text>
        <div className="mb-3">
          <Badge bg="success" className="me-2">{location.cost}</Badge>
          <Badge bg="info">{location.category}</Badge>
        </div>
        <div className="d-grid gap-2">
            {/* Button changes color and text based on whether location is saved */}
          <Button 
            variant={isSaved ? "success" : "outline-primary"} 
            size="sm"
            onClick={handleAddToPlanner}
          >
            {isSaved ? "✓ Saved to Planner" : "Add to Planner"}
          </Button>
          <Link to={`/destination/${location.id}`}>
            <Button variant="primary" className="w-100">View Details</Button>
          </Link>
        </div>
      </Card.Body>
    </Card>
  );
}

export default LocationCard;