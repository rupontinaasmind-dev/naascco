import React, { useState } from 'react';
import blog1 from "../../assets/images/blog1.png";
import blog2 from "../../assets/images/blog2.png";
import blog3 from "../../assets/images/blog3.png";
import blog4 from "../../assets/images/blog4.png";
import blog5 from "../../assets/images/blog5.png";
import blog6 from "../../assets/images/blog6.png";

const blogCategories = [
    { id: 'all', name: 'All posts' },
    { id: 'E-commerce Tips', name: 'E-commerce Tips' },
    { id: 'Delivery Guides', name: 'Delivery Guides' },
    { id: 'COD & Finance', name: 'COD & Finance' },
    { id: 'Tech & API', name: 'Tech & API' }
];

const blogPosts = [
    { id: 1, image: blog1, category: 'E-commerce Tips', title: 'How to reduce return rates in your online store', date: '08 Apr 2026', readTime: '5 min read' },
    { id: 2, image: blog2, category: 'Delivery Guides', title: 'Best practices for last-mile delivery success', date: '10 Apr 2026', readTime: '4 min read' },
    { id: 3, image: blog3, category: 'COD & Finance', title: 'Managing cash flow with Cash on Delivery', date: '12 Apr 2026', readTime: '6 min read' },
    { id: 4, image: blog4, category: 'Tech & API', title: 'Integrating our API into your custom checkout', date: '15 Apr 2026', readTime: '7 min read' },
    { id: 5, image: blog5, category: 'E-commerce Tips', title: 'Top 5 packaging tips for fragile items', date: '18 Apr 2026', readTime: '3 min read' },
    { id: 6, image: blog6, category: 'Delivery Guides', title: 'How tracking updates improve customer trust', date: '20 Apr 2026', readTime: '5 min read' },
    { id: 7, image: blog1, category: 'E-commerce Tips', title: 'Strategies for holiday season shipping rushes', date: '22 Apr 2026', readTime: '6 min read' },
    { id: 8, image: blog2, category: 'COD & Finance', title: 'Why COD is still king in emerging markets', date: '25 Apr 2026', readTime: '4 min read' },
    { id: 9, image: blog3, category: 'Tech & API', title: 'Webhooks vs REST: What to use for tracking', date: '28 Apr 2026', readTime: '8 min read' },
    { id: 10, image: blog4, category: 'Delivery Guides', title: 'Reducing carbon footprint in logistics', date: '01 May 2026', readTime: '5 min read' },
    { id: 11, image: blog5, category: 'E-commerce Tips', title: 'How to write perfect product descriptions', date: '05 May 2026', readTime: '4 min read' },
    { id: 12, image: blog6, category: 'Tech & API', title: 'Securing customer data during transit', date: '08 May 2026', readTime: '6 min read' },
    { id: 13, image: blog6, category: 'Tech & API', title: 'Securing customer data during transit', date: '08 May 2026', readTime: '6 min read' }
];

export default function LatestBlogNews() {
    const [activeCategory, setActiveCategory] = useState('all');
    const [visibleCount, setVisibleCount] = useState(6);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const handleCategoryClick = (categoryId) => {
        setActiveCategory(categoryId);
        setVisibleCount(6); // Reset visible count when changing category
    };

    const handleSeeMore = () => {
        setVisibleCount(prev => prev + 6);
    };

    const filteredPosts = blogPosts.filter(post => {
        const matchesCategory = activeCategory === 'all' || post.category === activeCategory;
        const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const displayedPosts = filteredPosts.slice(0, visibleCount);

    return (
        <section className="bg-[#F9FAFB] py-16 md:py-24">
            <div className="main-container">
                {/* Header Section */}
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8">
                    Latest Blog & News
                </h2>

                {/* Categories & Search */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
                    <div className="flex flex-wrap items-center gap-3">
                        {blogCategories.map((category) => (
                            <button
                                key={category.id}
                                onClick={() => handleCategoryClick(category.id)}
                                className={`px-4 py-2 rounded-full text-xs md:text-sm font-semibold transition-colors duration-300 ${activeCategory === category.id
                                    ? 'bg-[#084298] text-white'
                                    : 'bg-[#EBF3FE] text-[#084298] hover:bg-blue-100'
                                    }`}
                            >
                                {category.name}
                            </button>
                        ))}
                    </div>
                    <div className="flex items-center">
                        <div className={`overflow-hidden transition-all duration-500 ease-in-out flex items-center ${isSearchOpen ? 'w-[150px] md:w-48 opacity-100 mr-2' : 'w-0 opacity-0'}`}>
                            <input 
                                type="text" 
                                placeholder="Search..." 
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full px-4 py-2 text-sm border border-gray-300 rounded-full focus:outline-none focus:border-[#084298] text-gray-800"
                            />
                        </div>
                        <button 
                            onClick={() => {
                                setIsSearchOpen(!isSearchOpen);
                                if (isSearchOpen) setSearchQuery(''); // Clear search when closing
                            }}
                            className="w-10 h-10 flex justify-center items-center rounded-full bg-[#EBF3FE] text-[#084298] hover:bg-blue-100 transition-colors duration-300 flex-shrink-0"
                        >
                            {isSearchOpen ? (
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                                </svg>
                            ) : (
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                                </svg>
                            )}
                        </button>
                    </div>
                </div>

                {/* Blog Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    {displayedPosts.map((post) => (
                        <div key={post.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100">
                            {/* Card Image */}
                            <div className="h-56 w-full relative overflow-hidden">
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                                />
                            </div>

                            {/* Card Content */}
                            <div className="p-6">
                                <span className="inline-block px-3 py-1 bg-[#EBF3FE] text-[#084298] text-xs font-semibold rounded-full mb-4">
                                    {post.category}
                                </span>
                                <h3 className="text-lg font-bold text-gray-800 leading-snug mb-4 hover:text-[#084298] transition-colors duration-300 cursor-pointer">
                                    {post.title}
                                </h3>
                                <div className="text-sm text-gray-500 font-medium">
                                    {post.date} &bull; {post.readTime}
                                </div>
                            </div>
                        </div>
                    ))}

                    {displayedPosts.length === 0 && (
                        <div className="col-span-full py-10 text-center text-gray-500">
                            No posts found for this category.
                        </div>
                    )}
                </div>

                {/* See More Button */}
                {visibleCount < filteredPosts.length && (
                    <div className="mt-12 flex justify-center">
                        <button
                            onClick={handleSeeMore}
                            className="bg-[#084298] hover:bg-[#07367c] text-white font-medium py-3 px-8 rounded-full transition-colors duration-300"
                        >
                            See More
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
}