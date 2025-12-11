import { Form } from 'react-bootstrap';

function BudgetFilter({ onChange }) {
  return (
    <Form.Group>
      <Form.Label>Budget</Form.Label>
      <Form.Select onChange={(e) => onChange('cost', e.target.value)}>
        <option value="">All Budgets</option>
        <option value="Free">Free</option>
        <option value="£">Budget (£)</option>
        <option value="££">Moderate (££)</option>
        <option value="£££">Premium (£££)</option>
      </Form.Select>
    </Form.Group>
  );
}

export default BudgetFilter;