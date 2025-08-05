import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import PostsSection from './components/PostsSection';
import PostDetails from './components/PostDetails';
import Footer from './components/Footer';
import BlogDetails from "./components/BlogDetails";
import BlogList from "./components/BlogList";
import './App.css';
import BubbleSort from './components/visualizer/BubbleSort';
function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route 
          path="/" 
          element={
            <>
              <HeroSection />  {/* Handles the subscription logic */}
              <PostsSection />
              
            </>
          } 
        /><Route path="/blog" element={<BlogList />} />
        <Route path="/posts/:id" element={<PostDetails />} /> {/* Route to PostDetails */}
        <Route path="/visualizer/bubble-sort" component={BubbleSort} />
        <Route path="/blog/:id" element={<BlogDetails />} />
        
        
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
