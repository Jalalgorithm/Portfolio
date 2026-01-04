import React from 'react';
import Hero from '../../components/sections/Hero/Hero';
import About from '../../components/sections/About/About';
import ServicesEnhanced from '../../components/sections/Services/Services';
import Portfolio from '../../components/sections/Portfolio/Portfolio';
import Blog from '../../components/sections/Blog/Blog';

export const Home: React.FC = () => {
  return (
    <>
      <Hero /> 
      <About/>   
      <ServicesEnhanced/>
      <Portfolio/>
      <Blog/>
    </>
  );
};