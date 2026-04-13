import { useParams, Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function BlogDetail({ blogs, onDelete }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const blog = blogs.find(b => b.id === (typeof id === 'string' && !isNaN(id) ? parseInt(id) : id));
  const [isLiked, setIsLiked] = useState(false);

  if (!blog) {
    return (
      <main className="max-w-4xl mx-auto px-8 py-16" role="main">
        <div className="text-center py-16">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Article not found</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-4 mb-8">Sorry, the article you're looking for doesn't exist.</p>
          <Link to="/" className="text-indigo-600 dark:text-indigo-400 font-bold hover:text-purple-600 dark:hover:text-purple-400 transition-colors">← Back to Articles</Link>
        </div>
      </main>
    );
  }

  // Find related blogs (same category, different article)
  const relatedBlogs = blogs
    .filter(b => b.category === blog.category && b.id !== blog.id)
    .slice(0, 3);

  return (
    <main className="w-full" role="main">
      {/* Top Navign */}
      <nav className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-8 py-6 flex items-center justify-between">
          <Link to="/" className="text-indigo-600 dark:text-indigo-400 font-bold hover:text-purple-600 dark:hover:text-purple-400 transition-colors inline-flex items-center gap-2 text-lg">
            ← Back
          </Link>
          <div className="flex items-center gap-8">
            {blog.isUserCreated && (
              <button
                onClick={() => {
                  onDelete(blog.id);
                  navigate('/');
                }}
                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 rounded text-xs font-bold transition-colors flex items-center gap-2"
                title="Delete your post"
              >
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                </svg>
                DELETE
              </button>
            )}
            <span className="text-base text-gray-600 dark:text-gray-400">📖 {blog.readingTime}m read • 👀 {blog.views.toLocaleString()}</span>
            <button
              onClick={() => setIsLiked(!isLiked)}
              className={`text-2xl transition-transform duration-200 ${isLiked ? 'scale-110' : 'hover:scale-110'}`}
            >
              {isLiked ? '❤️' : '🤍'}
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-8 py-20">
        {/* Header */}
        <header className="mb-20">
          {/* Hero Image */}
          <div className="w-full h-96 rounded-2xl overflow-hidden bg-gradient-to-r from-indigo-600 to-purple-600 mb-16 shadow-2xl">
            <img 
              src={blog.image} 
              alt={blog.title}
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="flex flex-col gap-8">
            {/* Category & Featured Badge */}
            <div className="flex items-center gap-4">
              <span className="inline-flex bg-indigo-600 text-white px-5 py-3 rounded-full text-xs font-bold uppercase tracking-widest">
                {blog.category}
              </span>
              {blog.featured && (
                <span className="inline-flex bg-yellow-400 text-gray-900 px-5 py-3 rounded-full text-xs font-bold uppercase tracking-widest">
                  ⭐ Featured
                </span>
              )}
            </div>
            
            {/* Title */}
            <h1 className="text-6xl font-black text-gray-900 dark:text-gray-100 leading-tight" role="heading" aria-level="1">
              {blog.title}
            </h1>
            
            {/* Author and Stats */}
            <div className="flex flex-col md:flex-row md:items-center gap-8 py-8 border-t border-b border-gray-200 dark:border-gray-700">
              <div className="flex gap-5 items-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold text-2xl">
                  {blog.author.charAt(0).toUpperCase()}
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-gray-900 dark:text-gray-100 text-lg">{blog.author}</span>
                  <time dateTime={blog.date} className="text-base text-gray-600 dark:text-gray-400">
                    {blog.date}
                  </time>
                </div>
              </div>
              
              {/* Stats */}
              <div className="flex gap-10 md:ml-auto text-base text-gray-600 dark:text-gray-400">
                <span className="flex items-center gap-3">
                  <span>📖</span> {blog.readingTime} min read
                </span>
                <span className="flex items-center gap-3">
                  <span>👀</span> {blog.views.toLocaleString()} views
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <article className="text-xl leading-relaxed text-gray-700 dark:text-gray-300 flex flex-col gap-8 mb-24">
          {blog.content.split('\n\n').map((paragraph, index) => (
            <p key={index} className="m-0">{paragraph}</p>
          ))}
        </article>

        {/* Related Articles */}
        {relatedBlogs.length > 0 && (
          <section className="pt-24 border-t-2 border-gray-200 dark:border-gray-700" aria-labelledby="related-heading">
            <h2 id="related-heading" className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-12">Related Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {relatedBlogs.map(relatedBlog => (
                <Link key={relatedBlog.id} to={`/blog/${relatedBlog.id}`} className="group">
                  <article 
                    className="flex flex-col gap-5 overflow-hidden transition-all duration-300 hover:-translate-y-2"
                    aria-labelledby={`related-title-${relatedBlog.id}`}
                  >
                    <div className="relative h-48 overflow-hidden rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600">
                      <img 
                        src={relatedBlog.image} 
                        alt={relatedBlog.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider mb-3">{relatedBlog.category}</p>
                      <h3 id={`related-title-${relatedBlog.id}`} className="text-lg font-bold text-gray-900 dark:text-gray-100 leading-snug mb-3 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                        {relatedBlog.title}
                      </h3>
                      <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                        <span>📖 {relatedBlog.readingTime}m</span>
                        <span>👀 {relatedBlog.views.toLocaleString()}</span>
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
