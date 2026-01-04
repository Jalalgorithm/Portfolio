import React, { ReactNode } from 'react';
import Header from './Nav/Header';
import Footer from './Footer/Footer'; 
import './Layout.css';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="layout">
      <Header/>
      <main className="main-content">{children}</main>
      <Footer/>
    </div>
  );
};

export default Layout;