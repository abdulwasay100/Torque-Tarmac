import blogData from '../data/blogData.json';

export function useBlogData() {
  const { site, categories, posts } = blogData;

  const getPostBySlug = (slug) => posts.find((p) => p.slug === slug);

  const getPostsByCategory = (categoryId) =>
    posts.filter((p) => p.category === categoryId);

  const getFeaturedPosts = () => posts.filter((p) => p.featured);

  const getCategoryById = (id) => categories.find((c) => c.id === id);

  const getLatestPosts = (count = 3) =>
    [...posts]
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, count);

  const searchPosts = (query) => {
    const q = query.toLowerCase().trim();
    if (!q) return posts;
    return posts.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    );
  };

  const getPostCountByCategory = (categoryId) =>
    posts.filter((p) => p.category === categoryId).length;

  return {
    site,
    categories,
    posts,
    getPostBySlug,
    getPostsByCategory,
    getFeaturedPosts,
    getCategoryById,
    getLatestPosts,
    searchPosts,
    getPostCountByCategory,
  };
}
