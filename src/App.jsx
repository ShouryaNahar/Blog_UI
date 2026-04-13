import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import BlogList from './components/BlogList';
import BlogDetail from './components/BlogDetail';
import AddBlog from './components/AddBlog';
import ScrollToTop from './components/ScrollToTop';
import { blogsData as initialBlogs } from './data/blogs';
import './index.css';

function App() {
  const [blogs, setBlogs] = useState(() => {
    const saved = localStorage.getItem('blogs');
    return saved ? JSON.parse(saved) : initialBlogs;
  });

  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });

  // Save blogs to localStorage when they change
  useEffect(() => {
    localStorage.setItem('blogs', JSON.stringify(blogs));
  }, [blogs]);

  // Apply theme whenever render happens
  useEffect(() => {
    const root = document.documentElement;
    const saved = localStorage.getItem('darkMode');
    const shouldBeDark = saved ? JSON.parse(saved) : false;
    
    if (shouldBeDark) {
      root.classList.add('dark');
      root.style.colorScheme = 'dark';
    } else {
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
    }
  }, []);

  // Update theme when isDarkMode changes
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
    const root = document.documentElement;
    
    if (isDarkMode) {
      root.classList.add('dark');
      root.style.colorScheme = 'dark';
      console.log('Dark mode enabled, dark class added:', root.className);
    } else {
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
      console.log('Light mode enabled, dark class removed:', root.className);
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(prev => !prev);
  };

  const handleAddBlog = (newBlog) => {
    setBlogs(prev => [newBlog, ...prev]);
  };

  const handleDeleteBlog = (id) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      setBlogs(prev => prev.filter(blog => blog.id !== id));
    }
  };

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300 flex flex-col">
        <Header isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
        
        <Routes>
          <Route 
            path="/" 
            element={<BlogList blogs={blogs} onDelete={handleDeleteBlog} />} 
          />
          <Route 
            path="/blog/:id" 
            element={<BlogDetail blogs={blogs} onDelete={handleDeleteBlog} />} 
          />
          <Route 
            path="/add-blog" 
            element={<AddBlog onAdd={handleAddBlog} />} 
          />
        </Routes>

        <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-16 transition-all duration-300" role="contentinfo">
          <div className="max-w-6xl mx-auto px-8 py-8 flex justify-between items-center gap-8">
            <p className="text-gray-600 dark:text-gray-400 text-sm m-0"></p>
            <nav className="flex gap-6" aria-label="Footer navigation">
              <a href="#privacy" className="text-indigo-600 dark:text-indigo-400 font-medium text-sm transition-colors duration-300 hover:text-purple-600 dark:hover:text-purple-400" aria-label="Privacy policy">Privacy</a>
              <a href="#terms" className="text-indigo-600 dark:text-indigo-400 font-medium text-sm transition-colors duration-300 hover:text-purple-600 dark:hover:text-purple-400" aria-label="Terms of service">Terms</a>
              <a href="#contact" className="text-indigo-600 dark:text-indigo-400 font-medium text-sm transition-colors duration-300 hover:text-purple-600 dark:hover:text-purple-400" aria-label="Contact us">Contact</a>
            </nav>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
