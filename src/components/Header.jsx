import { Link } from 'react-router-dom';
import { useState } from 'react';

export default function Header({ isDarkMode, toggleTheme }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-100 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 backdrop-blur-md bg-opacity-95 dark:bg-opacity-95 transition-all duration-300" role="banner">
      <div className="max-w-6xl mx-auto px-8 py-4 flex justify-between items-center gap-8">
        <Link to="/" className="flex items-center gap-2" aria-label="Blog Home">
          <span className="text-2xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent tracking-tight">DevBlog</span>
        </Link>
        
        <nav className="flex-1 flex justify-center" aria-label="Main navigation">
          <div className="flex gap-8 items-center">
            <button
              onClick={() => scrollToSection('hero-section')}
              className="text-gray-700 dark:text-gray-200 font-medium text-sm hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-300 relative pb-2 hover:after:w-full after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-gradient-to-r after:from-indigo-600 after:to-purple-600 after:transition-all after:duration-300 bg-transparent border-none cursor-pointer"
              type="button"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('hello')}
              className="text-gray-700 dark:text-gray-200 font-medium text-sm hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-300 relative pb-2 hover:after:w-full after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-gradient-to-r after:from-indigo-600 after:to-purple-600 after:transition-all after:duration-300 bg-transparent border-none cursor-pointer"
              type="button"
            >
              Articles
            </button>
            <button
              onClick={() => scrollToSection('filters-section')}
              className="text-gray-700 dark:text-gray-200 font-medium text-sm hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-300 relative pb-2 hover:after:w-full after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-gradient-to-r after:from-indigo-600 after:to-purple-600 after:transition-all after:duration-300 bg-transparent border-none cursor-pointer"
              type="button"
            >
              Categories
            </button>
            <Link to="/" className="text-gray-700 dark:text-gray-200 font-medium text-sm hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-300 relative pb-2 hover:after:w-full after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-gradient-to-r after:from-indigo-600 after:to-purple-600 after:transition-all after:duration-300">
              About
            </Link>
            <Link to="/add-blog" className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-xs font-bold transition-all hover:shadow-lg hover:shadow-indigo-500/25">
              Write Post
            </Link>
          </div>
        </nav>

        <button
          className="bg-gray-200 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 p-2.5 rounded-full cursor-pointer flex items-center justify-center transition-all duration-300 text-gray-800 dark:text-gray-100 w-10 h-10 hover:bg-gray-300 dark:hover:bg-gray-600 hover:scale-105 active:scale-95"
          onClick={toggleTheme}
          aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          aria-pressed={isDarkMode}
          title={isDarkMode ? 'Light mode' : 'Dark mode'}
        >
          {isDarkMode ? (
            <svg className="w-5 h-5 stroke-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
              <circle cx="12" cy="12" r="5" />
              <line x1="12" y1="1" x2="12" y2="3" />
              <line x1="12" y1="21" x2="12" y2="23" />
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
              <line x1="1" y1="12" x2="3" y2="12" />
              <line x1="21" y1="12" x2="23" y2="12" />
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
            </svg>
          ) : (
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          )}
        </button>
      </div>
    </header>
  );
}
