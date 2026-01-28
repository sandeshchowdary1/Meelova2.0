import React from 'react';
import LPNavbar from './LPNavbar';
import LPHero from './LPHero';
import LPCategories from './LPCategories';
import LPProcess from './LPProcess';
import LPFooter from './LPFooter';

const LandingPage = () => {
  return (
    <div className="main-section-container">
      <LPNavbar />
      <LPHero />
      <LPCategories />
      <LPProcess />
      <LPFooter />
    </div>
  );
};

export default LandingPage;
