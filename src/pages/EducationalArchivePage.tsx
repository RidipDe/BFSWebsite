import React from 'react';
import styled from 'styled-components';
import { theme } from '../styles/theme';
import bengaliCulturalHeritage from '../assets/educational-archive/Bengali Cultural Heritage.pdf';
import bengaliMusicAndDance from '../assets/educational-archive/Bengali Music and Dance.pdf';
import bfsDurgotsav2026 from '../assets/educational-archive/BFS Durgotsav 2026.pdf';
import durgotsavAnIntroduction from '../assets/educational-archive/Durgotsav An Introduction.pdf';
import theArtOfDhunuchiDance from '../assets/educational-archive/The Art of Dhunuchi Dance.pdf';
import theFiveDaysOfDurgotsav from '../assets/educational-archive/The Five Days of Durgotsav.pdf';

const archiveFiles = [
  { name: 'Bengali Cultural Heritage.pdf', url: bengaliCulturalHeritage },
  { name: 'Bengali Music and Dance.pdf', url: bengaliMusicAndDance },
  { name: 'BFS Durgotsav 2026.pdf', url: bfsDurgotsav2026 },
  { name: 'Durgotsav An Introduction.pdf', url: durgotsavAnIntroduction },
  { name: 'The Art of Dhunuchi Dance.pdf', url: theArtOfDhunuchiDance },
  { name: 'The Five Days of Durgotsav.pdf', url: theFiveDaysOfDurgotsav }
];

const PageContainer = styled.div`
  max-width: 1200px;
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
  margin: 0 auto;
  padding: 2rem clamp(1rem, 4vw, 2rem) 3rem;
`;

const PageTitle = styled.h1`
  font-size: clamp(1.8rem, 5vw, 2.5rem);
  color: ${theme.colors.primary};
  text-align: center;
  margin: 0 0 1rem;
`;

const PageDescription = styled.p`
  max-width: 600px;
  margin: 0 auto 2rem;
  color: ${theme.colors.text};
  font-size: 1.1rem;
  line-height: 1.6;
  text-align: center;
`;

const ArchiveGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
  gap: 1.5rem;
`;

const FileCard = styled.article`
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: clamp(1.25rem, 3vw, 2rem);
  border: 1px solid ${theme.colors.secondaryDark};
  border-radius: 8px;
  background: ${theme.colors.background};
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
`;

const FileType = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: ${theme.colors.textLight};
  font-size: 0.95rem;

  svg {
    width: 32px;
    height: 40px;
    flex-shrink: 0;
    color: ${theme.colors.primary};
  }
`;

const FileName = styled.h2`
  margin: 1.25rem 0 1.5rem;
  color: ${theme.colors.text};
  font-size: 1.25rem;
  line-height: 1.5;
  overflow-wrap: anywhere;
`;

const FileActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem 1rem;
  margin-top: auto;
`;

const FileLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  box-sizing: border-box;
  padding: 0.5rem 0.75rem;
  border-radius: 4px;
  color: ${theme.colors.primaryDark};
  font-weight: 600;
  text-underline-offset: 0.2em;

  &:hover {
    color: ${theme.colors.primaryDark};
    background: ${theme.colors.secondaryDark};
  }

  &:focus-visible {
    outline: 3px solid ${theme.colors.primary};
    outline-offset: 3px;
  }
`;

const OpenLink = styled(FileLink)`
  background: ${theme.colors.primary};
  color: ${theme.colors.fontText};
  text-decoration: none;

  &:hover {
    background: ${theme.colors.primaryDark};
    color: ${theme.colors.fontText};
  }
`;

const EducationalArchivePage: React.FC = () => (
  <PageContainer>
    <PageTitle>Educational Archive</PageTitle>
    <PageDescription>
      Explore Bengali culture and Durgotsav through these educational resources.
      Open a PDF in a new tab or download a copy to read later.
    </PageDescription>
    <ArchiveGrid>
      {archiveFiles.map(file => (
        <FileCard key={file.name}>
          <FileType>
            <svg viewBox="0 0 32 40" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M4 1h16l8 8v30H4z" />
              <path d="M20 1v8h8M10 18h12M10 24h12M10 30h8" />
            </svg>
            <span>PDF document</span>
          </FileType>
          <FileName>{file.name}</FileName>
          <FileActions>
            <OpenLink
              href={file.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${file.name} (new tab)`}
            >
              Open PDF
            </OpenLink>
            <FileLink href={file.url} download={file.name} aria-label={`Download ${file.name}`}>
              Download
            </FileLink>
          </FileActions>
        </FileCard>
      ))}
    </ArchiveGrid>
  </PageContainer>
);

export default EducationalArchivePage;
