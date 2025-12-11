import { Card, Button } from 'react-bootstrap';

function PlannerItem({ location, onRemove }) {
  return (
    <Card className="mb-3">
      <Card.Body className="d-flex justify-content-between align-items-center">
        <div>
          <h5>{location.name}</h5>
          <p className="text-muted mb-0">{location.area} • {location.cost}</p>
        </div>
        <Button 
          variant="danger" 
          size="sm"
          onClick={() => onRemove(location.id)}
        >
          Remove
        </Button>
      </Card.Body>
    </Card>
  );
}

export default PlannerItem;