import { Row, Col } from 'react-bootstrap';
import CategoryFilter from './CategoryFilter';
import BudgetFilter from './BudgetFilter';

function FilterBar({ onFilterChange }) {
  return (
    <div className="bg-light p-3 rounded mb-4">
      <Row>
        <Col md={4}>
          <CategoryFilter onChange={onFilterChange} />
        </Col>
        <Col md={4}>
          <BudgetFilter onChange={onFilterChange} />
        </Col>
      </Row>
    </div>
  );
}

export default FilterBar;