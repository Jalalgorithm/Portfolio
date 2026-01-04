import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import BlogPage from './pages/BlogPage';
import BlogPostPage from './pages/BlogPostPage';
import { Home } from './pages/Home';

const App: React.FC = () => {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path='/blog' element={<BlogPage/>}/>
        <Route path='/blog/:slug'element={<BlogPostPage/>}/>
        {/* Add other routes as needed */}
      </Routes>
    </Layout>
  );
};

export default App;