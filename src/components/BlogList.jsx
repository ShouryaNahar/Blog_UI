import { Link } from 'react-router-dom';
import { useState, useMemo, useRef, useEffect } from 'react';

export default function BlogList({ blogs, onDelete }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);
  const resultsRef = useRef(null);

  const categories = ['all', ...new Set(blogs.map(blog => blog.category.toLowerCase()))];
  
  // Get all unique tags
  const allTags = useMemo(() => {
    const tags = new Set();
    blogs.forEach(blog => {
      blog.tags?.forEach(tag => tags.add(tag));
    });
    return Array.from(tags).sort();
  }, [blogs]);

  // Filter and sort blogs
  const filteredBlogs = useMemo(() => {
    let filtered = blogs.filter(blog => {
      const matchCategory = selectedCategory === 'all' || blog.category.toLowerCase() === selectedCategory;
      const matchSearch = blog.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         blog.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      const matchTags = selectedTags.length === 0 || selectedTags.some(tag => blog.tags?.includes(tag));
      return matchCategory && matchSearch && matchTags;
    });

    // Always sort by newest
    filtered.sort((a, b) => new Date(b.date) - new Date(a.date));

    return filtered;
  }, [blogs, selectedCategory, searchQuery, selectedTags]);

  const featuredBlogs = blogs.filter(b => b.featured).slice(0, 3);

  const toggleTag = (tag) => {
    setSelectedTags(prev => 
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  // Scroll to results when search query changes
  useEffect(() => {
    if (searchQuery && resultsRef.current) {
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  }, [searchQuery]);

  return (
    <main className="w-full" role="main">
      {/* Hero Section */}
      <section id="hero-section" className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 text-white py-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-8 right-1/4 w-96 h-96 bg-white rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        </div>
        <div className="max-w-2xl mx-auto px-6 relative z-10 text-center">
          <h1 className="text-2xl md:text-3xl font-black mb-2 leading-tight">Discover Interesting Blogs</h1>
          
          {/* Search Bar */}
          <div className="relative max-w-md mx-auto">
            <input
              type="text"
              placeholder="Search... (Enter)"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  setSearchQuery(searchInput);
                }
              }}
              className="w-full px-4 py-2 rounded-full text-white-900 placeholder-white-500 focus:outline-none focus:ring-4 focus:ring-yellow-300 shadow-md text-sm"
              aria-label="Search articles"
            />
            <svg className="absolute right-4 top-2.5 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      {featuredBlogs.length > 0 && (
        <section className="max-w-6xl mx-auto px-6 py-8">
          <div className="mb-4">
            <h2 className="text-xl font-bold text-black-900 dark:text-black-100 uppercase tracking-tight">✨ Featured</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredBlogs.map((blog) => (
              <Link key={blog.id} to={`/blog/${blog.id}`} className="group">
                <article className="bg-black-500 from-indigo-50 to-purple-50 dark:from-gray-800 dark:to-gray-800 rounded-lg overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg border border-indigo-100 dark:border-gray-700">
                  <div className="relative h-32 overflow-hidden bg-gradient-to-r from-indigo-600 to-purple-600">
                    <img src={blog.image} alt={blog.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  </div>
                  <div className="p-4">
                    <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 leading-tight mb-2 line-clamp-2">{blog.title}</h3>
                    <div className="flex items-center gap-4 text-[10px] text-gray-500 dark:text-gray-400 font-semibold uppercase tracking-wider">
                      <span>{blog.views.toLocaleString()} VIEWS</span>
                      <span>•</span>
                      <span>{blog.readingTime}M READ</span>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Filters and Sorting */}
      <section id="filters-section" className="max-w-6xl mx-auto px-6 py-6 border-t border-gray-100 dark:border-gray-800">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Categories */}
          <div className="flex-1">
            <h3 className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-3">Categories</h3>
            <div className="flex  gap-2">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase transition-all duration-300 ${
                    selectedCategory === category
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-750'
                  }`}
                  aria-pressed={selectedCategory === category}
                >
                  {category === 'all' ? 'All' : category}
                </button>
              ))}
            </div>
          </div>

          {/* Tags */}
          {allTags.length > 0 && (
            <div className="flex-1">
              <h3 className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-3">Tags</h3>
              <div className="flex flex-wrap gap-1.5">
                {allTags.map(tag => (
                  <button
                    key={tag}
                    onClick={() => toggleTag(tag)}
                    className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase border transition-all duration-300 ${
                      selectedTags.includes(tag)
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-white dark:bg-gray-900 text-gray-400 dark:text-gray-500 border-gray-200 dark:border-gray-800 hover:border-indigo-400'
                    }`}
                    aria-pressed={selectedTags.includes(tag)}
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Blog Grid */}
      <section  id ="hello" ref={resultsRef} className="max-w-6xl mx-auto px-6 py-6 border-t border-gray-100 dark:border-gray-800">
        <div className="mb-6 flex justify-between items-center">
          <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
            {filteredBlogs.length} Articles Found
          </p>
          {(searchQuery || selectedCategory !== 'all' || selectedTags.length > 0) && (
            <button
              onClick={() => {
                setSearchQuery('');
                setSearchInput('');
                setSelectedCategory('all');
                setSelectedTags([]);
              }}
              className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase hover:underline"
            >
              Reset
            </button>
          )}
        </div>

        {filteredBlogs.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-sm font-bold text-gray-400 uppercase">No results</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBlogs.map(blog => (
              <Link to={`/blog/${blog.id}`}>
              <article 
                key={blog.id} 
                className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-lg overflow-hidden transition-all duration-200 flex flex-col h-full hover:border-indigo-500/50 group"
                role="article"
              >
                <div className="relative h-40 overflow-hidden">
                  <img 
                    src={blog.image} 
                    alt={blog.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <span className="absolute top-2 right-2 bg-indigo-600 text-white px-2 py-0.5 rounded text-[9px] font-bold uppercase">
                    {blog.category}
                  </span>
                  {blog.isUserCreated && (
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        onDelete(blog.id);
                      }}
                      className="absolute top-2 left-2 bg-red-500 hover:bg-red-600 text-white p-1.5 rounded shadow-lg transition-colors z-10"
                      title="Delete post"
                    >
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  )}
                </div>
                
                <div className="p-4 flex flex-col gap-2 flex-1">
                  <div className="flex gap-3 text-[9px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-tighter">
                    <span>{blog.date}</span>
                    <span>•</span>
                    <span>{blog.readingTime}M READ</span>
                  </div>
                  
                  <h3 className="text-base font-bold text-gray-900 dark:text-white leading-tight group-hover:text-indigo-600 transition-colors">
                    {blog.title}
                  </h3>
                  
                  <p className="text-xs text-gray-500 dark:text-gray-400 leading-normal line-clamp-2">
                    {blog.excerpt}
                  </p>

                </div>
              </article>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
