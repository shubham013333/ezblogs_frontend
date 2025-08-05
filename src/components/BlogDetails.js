import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import "./styles/BlogDetails.css";

function BlogDetails() {
    const { id } = useParams();
    const [post, setPost] = useState(null);
    const [allPosts, setAllPosts] = useState([]); // Store all posts for search
    const [searchTerm, setSearchTerm] = useState("");

    // Fetch all posts for search
    useEffect(() => {
        axios.get("http://127.0.0.1:8000/api/posts/")
            .then((res) => setAllPosts(res.data))
            .catch((err) => console.error("Error fetching posts:", err));
    }, []);

    // Fetch specific blog post
    useEffect(() => {
        axios.get(`http://127.0.0.1:8000/api/posts/${id}/`)
            .then((res) => setPost(res.data))
            .catch((err) => console.error("Error fetching post:", err));
    }, [id]);

    // Filter posts by search term
    const filteredPosts = allPosts.filter((item) =>
        item.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (!post) return <div className="loading">Loading...</div>;

    return (
        <div className="blog-details-container">
            {/* Search Bar */}
            <div className="search-container">
                <input
                    type="text"
                    placeholder="Search blogs..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                {searchTerm && (
                    <div className="search-results">
                        {filteredPosts.length > 0 ? (
                            filteredPosts.map((item) => (
                                <a key={item.id} href={`/blog/${item.id}`}>
                                    {item.title}
                                </a>
                            ))
                        ) : (
                            <p>No blogs found</p>
                        )}
                    </div>
                )}
            </div>

            {/* Blog Details */}
            <div className="blog-card">
                <h1 className="blog-title">{post.title}</h1>
                <p className="blog-date">
                    Published on {new Date(post.published_date).toLocaleDateString()}
                </p>
                <div
                    className="blog-content"
                    dangerouslySetInnerHTML={{ __html: post.content }}
                />
            </div>
        </div>
    );
}

export default BlogDetails;
