import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import Enrollment from './Enrollment.tsx';
import HomePage from './HomePage.tsx';
import AboutPage from './AboutPage.tsx';
import Games from './Games.tsx';
import './index.css';

const root = createRoot(document.getElementById('root')!);

// Check the current path and render the appropriate component
const currentPath = window.location.pathname;

if (currentPath === '/enrollment') {
  root.render(
    <StrictMode>
      <Enrollment onBack={() => { window.location.href = '/'; }} />
    </StrictMode>
  );
} else if (currentPath === '/home') {
  root.render(
    <StrictMode>
      <HomePage onLogout={() => { window.location.href = '/'; }} />
    </StrictMode>
  );
} else if (currentPath === '/about') {
  root.render(
    <StrictMode>
      <AboutPage onBack={() => { window.location.href = '/home'; }} />
    </StrictMode>
  );
} else if (currentPath === '/games') {
  root.render(
    <StrictMode>
      <Games onBack={() => { window.location.href = '/home'; }} />
    </StrictMode>
  );
} else {
  root.render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}
