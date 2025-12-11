import { useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import LocationCard from '../components/LocationCard';
import FilterBar from '../components/FilterBar';
import { locations } from '../data/locations';

function Destinations() {
    // Track the current filter selections (category and cost)
  const [filters, setFilters] = useState({ category: '', cost: '' });

  const handleFilterChange = (filterType, value) => {
    setFilters({ ...filters, [filterType]: value });
  };
// Filter the locations array based on the selected filters, if no filter is selected show everything
  const filteredLocations = locations.filter(location => {
    if (filters.category && location.category !== filters.category) return false;
    if (filters.cost && location.cost !== filters.cost) return false;
    return true;
  });

  return (
    <Container className="my-5">
      <h1 className="mb-4">Discover London</h1>
      <p className="lead mb-4">
        Explore our collection of must-visit spots around London.
      </p>
      
      <FilterBar onFilterChange={handleFilterChange} />
      {/* Bootstrap grid: 1 column on mobile, 2 on tablet, 3 on computer */}
      <Row xs={1} md={2} lg={3} className="g-4">
        {filteredLocations.map(location => (
          <Col key={location.id}>
            <LocationCard location={location} />
          </Col>
        ))}
      </Row>
      {/* Show a message if no locations match the filters */}
      {filteredLocations.length === 0 && (
        <div className="text-center mt-5">
          <p>No locations match your filters. Try adjusting your search!</p>
        </div>
      )}
    </Container>
  );
}

export default Destinations;