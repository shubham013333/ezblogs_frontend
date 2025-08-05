import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./styles/BlogList.css";

function BlogList() {
    const [blogs, setBlogs] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const blogsPerPage = 6; // number of blogs per page

    useEffect(() => {
        axios.get("http://127.0.0.1:8000/api/posts/")
            .then((res) => setBlogs(res.data))
            .catch((err) => console.error("Error fetching blogs:", err));
    }, []);

    // Filter blogs by search
    const filteredBlogs = blogs.filter((blog) =>
        blog.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Pagination logic
    const indexOfLastBlog = currentPage * blogsPerPage;
    const indexOfFirstBlog = indexOfLastBlog - blogsPerPage;
    const currentBlogs = filteredBlogs.slice(indexOfFirstBlog, indexOfLastBlog);
    const totalPages = Math.ceil(filteredBlogs.length / blogsPerPage);

    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
        window.scrollTo({ top: 0, behavior: "smooth" }); // scroll to top on page change
    };

    return (
        <div className="blog-list-container">
            {/* Search Bar */}
            <div className="search-container">
                <input
                    type="text"
                    placeholder="Search blogs..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            {/* Blog Cards */}
            <div className="blog-grid">
                {currentBlogs.length > 0 ? (
                    currentBlogs.map((blog) => (
                        <div key={blog.id} className="blog-card">
                            <h2>{blog.title}</h2>
                            <p className="blog-date">
                                {new Date(blog.published_date).toLocaleDateString()}
                            </p>
                            <div
                                className="blog-excerpt"
                                dangerouslySetInnerHTML={{
                                    __html:
                                        blog.content.length > 150
                                            ? blog.content.substring(0, 150) + "..."
                                            : blog.content,
                                }}
                            />
                            <Link to={`/blog/${blog.id}`} className="read-more">
                                Read More →
                            </Link>
                        </div>
                    ))
                ) : (
                    <p>No blogs found.</p>
                )}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="pagination">
                    <button
                        disabled={currentPage === 1}
                        onClick={() => handlePageChange(currentPage - 1)}
                    >
                        Previous
                    </button>

                    {Array.from({ length: totalPages }, (_, index) => (
                        <button
                            key={index + 1}
                            className={currentPage === index + 1 ? "active" : ""}
                            onClick={() => handlePageChange(index + 1)}
                        >
                            {index + 1}
                        </button>
                    ))}

                    <button
                        disabled={currentPage === totalPages}
                        onClick={() => handlePageChange(currentPage + 1)}
                    >
                        Next
                    </button>
                </div>
            )}
        </div>
    );
}

export default BlogList;
