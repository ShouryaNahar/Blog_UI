export const blogsData = [
  {
    id: 1,
    title: "The Future of Web Development",
    author: "Sarah Chen",
    date: "March 28, 2026",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&q=80",
    excerpt: "Discover the latest trends and technologies shaping the future of web development.",
    readingTime: 8,
    views: 2540,
    featured: true,
    tags: ["webdev", "trends", "future", "technology"],
    content: `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.

Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.

In the fast-paced world of web development, staying current with new technologies is crucial. From AI-powered tools to advanced frameworks, the landscape continues to evolve rapidly. Developers today have access to powerful tools that make building scalable applications easier than ever.

Web development has come a long way from the days of simple HTML pages. Today's applications rival desktop software in their complexity and capabilities. The rise of frameworks like React, Vue, and Svelte has revolutionized how we build interactive user interfaces.

Looking forward, we can expect continued innovation in areas like WebAssembly, edge computing, and real-time collaboration tools. The future is bright for web developers who embrace continuous learning.`,
  },
  {
    id: 2,
    title: "Mastering React Hooks",
    author: "John Developer",
    date: "March 25, 2026",
    category: "React",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&q=80",
    excerpt: "Learn how to use React Hooks effectively to manage state and side effects.",
    readingTime: 12,
    views: 3120,
    featured: true,
    tags: ["react", "hooks", "javascript", "tutorial"],
    content: `React Hooks have transformed the way we write React components. Gone are the days when you had to use class components to access state and lifecycle methods. Now, with functional components and hooks, you can achieve the same functionality with cleaner, more elegant code.

useState is the most commonly used hook, allowing you to add state to functional components. useEffect lets you perform side effects such as fetching data or subscribing to events. These two hooks alone cover most of your component's needs.

But React offers many more hooks including useContext, useReducer, useCallback, useMemo, and custom hooks. Understanding when and how to use each hook is key to writing performant and maintainable React applications.

One of the biggest advantages of hooks is code reusability. With custom hooks, you can extract component logic into reusable functions. This promotes DRY principles and makes your codebase more maintainable.

Hooks do have rules though. They must be called at the top level of your function, and they must be called unconditionally. Using a linter like eslint-plugin-react-hooks can help you follow these rules and avoid common pitfalls.

Whether you're new to React or upgrading from older versions, mastering hooks is essential for modern React development.`,
  },
  {
    id: 3,
    title: "CSS Grid: A Complete Guide",
    author: "Emily Design",
    date: "March 22, 2026",
    category: "CSS",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&q=80",
    excerpt: "Master CSS Grid and create complex layouts with ease.",
    readingTime: 10,
    views: 1890,
    featured: false,
    tags: ["css", "grid", "layout", "tutorial"],
    content: `CSS Grid is a powerful layout system that revolutionized web design. Unlike Flexbox which is primarily one-dimensional, CSS Grid gives us true two-dimensional layout control.

The beauty of CSS Grid lies in its simplicity and power. With just a few properties, you can create complex, responsive layouts that would have required extensive media queries and wrappers in the past.

Grid containers and grid items are the foundation of CSS Grid. You define a grid on the container with properties like grid-template-columns and grid-template-rows, and then place items within that grid using properties like grid-column and grid-row.

One of the most powerful features is the ability to use grid templates. Named grid areas allow you to visualize your layout in CSS, making your code more maintainable and easier to understand.

CSS Grid works perfectly with Flexbox. While Grid handles the overall page layout, Flexbox can be used within grid items for more fine-grained control. This combination gives you the flexibility to create any layout you can imagine.

Browser support for CSS Grid is excellent across modern browsers, making it safe to use in production. Whether you're building a simple blog layout or a complex dashboard, CSS Grid should be in your toolkit.`,
  },
  {
    id: 4,
    title: "Web Performance Optimization",
    author: "Michael Speed",
    date: "March 19, 2026",
    category: "Performance",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&q=80",
    excerpt: "Essential techniques to make your web applications faster and more efficient.",
    readingTime: 11,
    views: 2250,
    featured: true,
    tags: ["performance", "optimization", "webdev", "speed"],
    content: `Performance is a critical aspect of modern web development. Users expect websites to load quickly and respond instantly to their interactions. In this guide, we'll explore key techniques to optimize your web applications.

Image optimization is one of the most impactful changes you can make. Serving appropriately sized images, using modern formats like WebP, and implementing lazy loading can dramatically reduce load times. Tools like ImageOptim and online services can help automate this process.

Code splitting is another crucial technique. Instead of serving one large JavaScript bundle, you can split your code into smaller chunks that are loaded on demand. This significantly improves initial load time and can be easily implemented with most modern build tools.

Caching strategies are essential for performance. Browser caching allows repeated visits to be much faster. Service workers take this further by enabling offline functionality and advanced caching strategies.

Minification and compression reduce file sizes. Gzip compression is widely supported and can reduce your bundle size by 50-70%. Minifying CSS and JavaScript removes unnecessary characters without affecting functionality.

Server-side rendering (SSR) and static site generation (SSG) can provide tremendous performance benefits. By pre-rendering content, you eliminate the need for client-side rendering, resulting in faster Time to First Contentful Paint (FCP).

Regular monitoring and profiling using tools like Lighthouse and WebPageTest helps you identify bottlenecks and track improvements over time.`,
  },
  {
    id: 5,
    title: "Introduction to TypeScript",
    author: "David Types",
    date: "March 16, 2026",
    category: "TypeScript",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&q=80",
    excerpt: "Why TypeScript is becoming essential for modern JavaScript development.",
    readingTime: 9,
    views: 1650,
    featured: false,
    tags: ["typescript", "javascript", "types", "tutorial"],
    content: `TypeScript has gained enormous popularity in recent years and for good reason. It brings static typing to JavaScript, helping you catch errors before runtime and provide better IDE support.

The basics of TypeScript are straightforward. You define types for your variables, functions, and objects. The TypeScript compiler then checks that you're using these types correctly throughout your code.

One of the best parts about TypeScript is that it's a superset of JavaScript. Any valid JavaScript is valid TypeScript, making the migration path smooth. You can start by adding TypeScript gradually to your existing projects.

Interfaces are a powerful feature in TypeScript that allow you to define the structure of objects. They're particularly useful for documenting your code and ensuring consistency across your codebase.

Generics allow you to write flexible, reusable code while maintaining type safety. Instead of using 'any', generics let you create functions and classes that work with multiple types while preserving type information.

While there's a learning curve, the benefits of TypeScript are substantial. The ability to refactor with confidence, better intellisense support, and catching errors early all lead to higher code quality and improved developer experience.`,
  },
  {
    id: 6,
    title: "Building Accessible Web Apps",
    author: "Accessibility Alex",
    date: "March 13, 2026",
    category: "Accessibility",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&q=80",
    excerpt: "Create inclusive web applications that work for everyone.",
    readingTime: 13,
    views: 892,
    featured: false,
    tags: ["accessibility", "a11y", "inclusive", "wcag"],
    content: `Web accessibility is not just about compliance; it's about creating inclusive experiences for all users. Whether someone uses a screen reader, keyboard only, or has various disabilities, your website should be usable by everyone.

Semantic HTML is the foundation of accessible web applications. Using proper heading tags, nav elements, buttons, and forms helps assistive technologies understand your page structure. Screen readers rely on semantic elements to provide context to users.

ARIA attributes provide additional meaning to elements when semantic HTML isn't sufficient. Attributes like aria-label, aria-labelledby, and aria-describedby help you communicate intent to screen reader users.

Keyboard navigation is essential. Every interactive element should be reachable and operable using only the keyboard. The tab order should make sense, and there should be a visible focus indicator so users know which element is currently focused.

Color contrast is critical for users with low vision. Text should have sufficient contrast against its background. Tools like WebAIM Color Contrast Checker make it easy to verify your colors meet WCAG standards.

Alternative text for images helps users who can't see them. Be descriptive but concise, and avoid phrases like "image of" since screen readers already announce that it's an image.

Testing your website with real assistive technologies and with real users with disabilities is invaluable. Automated tools can catch many issues, but human testing reveals problems that automation misses.

Making your web applications accessible benefits everyone, not just users with disabilities. Better semantic HTML improves SEO, and better keyboard navigation helps power users and those in noisy environments.`,
  },
];
