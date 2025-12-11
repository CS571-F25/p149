import { Container, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function HeroSection() {
  return (
    <div 
      style={{
        backgroundImage: 'url(/images/image10.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center center',
        height: '1150px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative'
      }}
    >
      <div 
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)'
        }}
      />
      
      <Container style={{ position: 'relative', zIndex: 1 }} className="text-center text-white">
        <h1 className="display-3 mb-4 fw-bold">Welcome to London Loop</h1>
        <p className="lead mb-4 fs-4">
          Your student made guide to the best spots in London. 
          Discover street art, food markets, parks, and more!
        </p>
        <Link to="/destinations">
          <Button variant="primary" size="lg">Explore Destinations</Button>
        </Link>
      </Container>
    </div>
  );
}

export default HeroSection;