import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import BlogPage from './pages/BlogPage';
import BlogPostPage from './pages/BlogPostPage';
import { Home } from './pages/Home';
import Portfolio from '../components/sections/Portfolio/Portfolio';
import ProjectDetail from './pages/ProjectDetail';

const App: React.FC = () => {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path='/blog' element={<BlogPage/>}/>
        <Route path='/blog/:slug'element={<BlogPostPage/>}/>

        <Route path='/portfolio/:id' element={<ProjectDetail/>}/>
        {/* Add other routes as needed */}
      </Routes>
    </Layout>
  );
};

export default App;