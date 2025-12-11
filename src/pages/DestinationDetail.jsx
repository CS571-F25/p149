import { useParams, Link } from 'react-router-dom';
import { Container, Row, Col, Button, Badge } from 'react-bootstrap';
import { locations } from '../data/locations';

function DestinationDetail() {
    // Get the id from the url
  const { id } = useParams();
  // Find the matching location in our data arra, parseInt converts string id to a number
  const location = locations.find(loc => loc.id === parseInt(id));

  // If no location matches, show an error message
  if (!location) {
    return (
      <Container className="my-5">
        <h2>Location not found</h2>
        <Link to="/destinations">
          <Button variant="primary">Back to Destinations</Button>
        </Link>
      </Container>
    );
  }

  return (
    <Container className="my-5">
      <Link to="/destinations" className="btn btn-outline-secondary mb-4">
        ← Back to Destinations
      </Link>
      
      <Row>
        <Col md={6}>
          <img 
            src={location.image} 
            alt={location.name}
            className="img-fluid rounded shadow"
          />
        </Col>
        <Col md={6}>
          <h1>{location.name}</h1>
          <p className="text-muted lead">{location.area}</p>
          
          <div className="mb-3">
            <Badge bg="success" className="me-2">{location.cost}</Badge>
            <Badge bg="info">{location.category}</Badge>
          </div>
          
          <p className="fs-5">{location.fullDescription}</p>
          
          <hr />
          
          <h5>Details</h5>
          <p><strong>Hours:</strong> {location.hours}</p>
          <p><strong>How to get there:</strong> {location.transport}</p>
          
          <Button variant="primary" size="lg" className="mt-3">
            Add to My Planner
          </Button>
        </Col>
      </Row>
    </Container>
  );
}

export default DestinationDetail;