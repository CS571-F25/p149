import { Form } from 'react-bootstrap';

function CategoryFilter({ onChange }) {
  return (
    <Form.Group>
      <Form.Label>Category</Form.Label>
      <Form.Select onChange={(e) => onChange('category', e.target.value)}>
        <option value="">All Categories</option>
        <option value="Food">Food</option>
        <option value="Art">Art</option>
        <option value="Parks">Parks</option>
        <option value="Entertainment">Entertainment</option>
      </Form.Select>
    </Form.Group>
  );
}

export default CategoryFilter;