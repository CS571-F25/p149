import { Container } from 'react-bootstrap';
import HeroSection from '../components/HeroSection';

function Home() {
  return (
    <>
      <HeroSection />
      
      <Container className="my-5">
        <div className="text-center">
          <h2 className="mb-4">Explore London Like a Local</h2>
          <p className="lead">
            From iconic landmarks to hidden gems, discover the best experiences 
            London has to offer - all made by a student who's been there!
          </p>
        </div>
      </Container>
    </>
  );
}

export default Home;