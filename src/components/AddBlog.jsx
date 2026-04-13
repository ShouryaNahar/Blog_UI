import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CATEGORIES = ['Technology', 'React', 'CSS', 'Performance', 'TypeScript', 'Design', 'Development', 'Productivity', 'Innovation', 'AI'];
const AVAILABLE_TAGS = ['webdev', 'trends', 'future', 'technology', 'react', 'hooks', 'javascript', 'tutorial', 'css', 'grid', 'layout', 'performance', 'optimization', 'speed', 'typescript', 'types', 'programming', 'ux', 'cloud', 'automation', 'productivity'];

export default function AddBlog({ onAdd }) {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    category: CATEGORIES[0],
    excerpt: '',
    content: '',
    tags: [],
  });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.tags.length === 0) {
      alert('Please select at least one tag');
      return;
    }
    const newBlog = {
      ...formData,
      id: Date.now(),
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&q=80',
      readingTime: Math.ceil(formData.content.split(' ').length / 200),
      views: 0,
      featured: false,
      isUserCreated: true,
    };
    onAdd(newBlog);
    navigate('/');
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const toggleTag = (tag) => {
    setFormData(prev => {
      const newTags = prev.tags.includes(tag)
        ? prev.tags.filter(t => t !== tag)
        : [...prev.tags, tag];
      return { ...prev, tags: newTags };
    });
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-black mb-8 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Create New Post</h1>
      
      <form onSubmit={handleSubmit} className="flex flex-col gap-6 bg-white dark:bg-gray-900 p-8 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-xl">
        <div className="flex flex-col gap-2">
          <label className="text-xs font-black uppercase tracking-widest text-gray-400">Title</label>
          <input
            required
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-white"
            placeholder="Enter blog title"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-xs font-black uppercase tracking-widest text-gray-400">Author</label>
            <input
              required
              name="author"
              value={formData.author}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-white"
              placeholder="Your name"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-xs font-black uppercase tracking-widest text-gray-400">Category</label>
            <select
              required
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-white appearance-none"
            >
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xs font-black uppercase tracking-widest text-gray-400">Excerpt</label>
          <textarea
            required
            name="excerpt"
            value={formData.excerpt}
            onChange={handleChange}
            rows="2"
            className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-white resize-none"
            placeholder="Short summary of the post"
          ></textarea>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xs font-black uppercase tracking-widest text-gray-400">Content</label>
          <textarea
            required
            name="content"
            value={formData.content}
            onChange={handleChange}
            rows="8"
            className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-white resize-none"
            placeholder="Write your story..."
          ></textarea>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xs font-black uppercase tracking-widest text-gray-400">Tags (select multiple)</label>
          <div className="flex flex-wrap gap-2 mt-1">
            {AVAILABLE_TAGS.map(tag => (
              <button
                type="button"
                key={tag}
                onClick={() => toggleTag(tag)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                  formData.tags.includes(tag)
                    ? 'bg-indigo-600 border-indigo-600 text-white shadow-md'
                    : 'bg-transparent border-gray-200 dark:border-gray-700 text-gray-500 hover:border-indigo-400'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-4 pt-4">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="flex-1 py-4 rounded-xl font-bold text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all font-sans"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex-1 py-4 rounded-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg hover:shadow-indigo-500/25 transition-all font-sans"
          >
            Publish Post
          </button>
        </div>
      </form>
    </div>
  );
}
