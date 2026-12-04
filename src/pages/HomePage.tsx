import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { theme } from '../styles/theme';
import { FaHeart, FaUsers, FaCalendarAlt } from 'react-icons/fa';

const heroImage = '/images/wb2-.png';
const heroFeatherMask = '/images/hero-feather-mask.svg';

const HeroSection = styled.section`
  position: relative;
  isolation: isolate;
  overflow: hidden;
  background-color: ${theme.colors.secondaryDark};
  min-height: 85vh;
  min-height: 85svh;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: center;
  color: white;
  text-align: center;

  &::before, &::after {
    content: '';
    position: absolute;
    pointer-events: none;
  }

  &::before {
    inset: -12px;
    z-index: 0;
    background: url('${heroImage}') center / cover no-repeat;
    filter: blur(8px);
  }

  &::after {
    inset: 0;
    z-index: 2;
    background: linear-gradient(rgba(255, 247, 247, 0.3), rgba(129, 127, 127, 0.6));
  }
`;

const HeroImageSoftEdge = styled.div`
  position: absolute;
  inset: 0;
  z-index: 1;
  background: url('${heroImage}') center / contain no-repeat;
  filter: blur(8px);
  pointer-events: none;
`;

const HeroImage = styled.img`
  position: absolute;
  inset: 0;
  z-index: 1;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center;
  min-width: 0;
  pointer-events: none;
  -webkit-mask-image: url('${heroFeatherMask}');
  mask-image: url('${heroFeatherMask}');
  -webkit-mask-size: contain;
  mask-size: contain;
  -webkit-mask-position: center;
  mask-position: center;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
`;

const HeroButton = styled(Link)`
  display: inline-block;
  text-decoration: none;
  background-color: ${theme.colors.primary};
  color: ${theme.colors.fontText};
  border: none;
  padding: 1rem 2rem;
  font-size: 1.1rem;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 1rem;
  min-height: 44px;
  max-width: 100%;

  &:hover {
    background-color: ${theme.colors.primaryLight};
    color: ${theme.colors.fontText};
    transform: translateY(-2px);
  }
`;

const HeroContent = styled.div`
  grid-area: 1 / 1;
  z-index: 3;
  justify-self: center;
  width: 100%;
  max-width: 800px;
  padding: clamp(3rem, 10vh, 6rem) 1rem;
  text-align: center;
  
  h1 {
    font-size: clamp(2rem, 5vw, 3.5rem);
    line-height: 1.2;
    margin-bottom: 1rem;
    text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
  }
  
  p {
    font-size: clamp(1.05rem, 3vw, 1.5rem);
    margin-bottom: 2rem;
    text-shadow: 1px 1px 2px rgba(0,0,0,0.3);
  }
`;

const HighlightsSection = styled.section`
  padding: clamp(2rem, 5vw, 4rem) 1rem;
  background-color: ${theme.colors.secondary};
`;

const HighlightsContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const HighlightsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
  gap: 2rem;
  margin-top: 2rem;
`;

const HighlightCard = styled.div`
  text-align: center;
  padding: clamp(1.25rem, 4vw, 2rem);
  min-width: 0;
  background-color: ${theme.colors.background};
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }

  .icon {
    font-size: 2.5rem;
    color: ${theme.colors.primary};
    margin-bottom: 1rem;
  }

  h3 {
    color: ${theme.colors.text};
    margin-bottom: 1rem;
  }

  p {
    color: ${theme.colors.textLight};
  }

  .stat {
    font-size: 2rem;
    font-weight: bold;
    color: ${theme.colors.primary};
    margin: 1rem 0;
  }
`;

const HomePage: React.FC = () => {
  return (
    <div>
      <HeroSection>
        <HeroImageSoftEdge aria-hidden="true" />
        <HeroImage src={heroImage} alt="" aria-hidden="true" width={1536} height={1024} fetchPriority="high" />
        <HeroContent>
          <h1>Bengali Friends of Seattle</h1>
          <p>Celebrating Bengali Culture in the Pacific Northwest</p>
          <HeroButton to="/contact">Join Our Community</HeroButton>
        </HeroContent>
      </HeroSection>

      <HighlightsSection>
        <HighlightsContainer>
          <h2 style={{ textAlign: 'center', color: theme.colors.text }}>BFS Community Highlights</h2>
          <HighlightsGrid>
            <HighlightCard>
              <FaUsers className="icon" />
              <h3>Growing Community</h3>
              <div className="stat">300+</div>
              <p>Active Bengali families in the Greater Seattle area</p>
            </HighlightCard>

            <HighlightCard>
              <FaCalendarAlt className="icon" />
              <h3>Annual Events</h3>
              <div className="stat">10+</div>
              <p>Cultural events and festivals celebrated annually</p>
            </HighlightCard>

            <HighlightCard>
              <FaHeart className="icon" />
              <h3>Years of Heritage</h3>
              <div className="stat">5+</div>
              <p>Years of preserving Bengali culture in Seattle</p>
            </HighlightCard>
          </HighlightsGrid>
        </HighlightsContainer>
      </HighlightsSection>
    </div>
  );
};

export default HomePage;
