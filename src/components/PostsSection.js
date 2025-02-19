// frontend/src/components/PostsSection.js

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import './styles/PostsSection.css';

function PostsSection() {
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const response = await axios.get('http://127.0.0.1:8000/api/posts/');
                setPosts(response.data);
            } catch (error) {
                console.error('Error fetching posts:', error);
            }
        };

        fetchPosts();
    }, []);

    return (
        <div className="posts-section" id="posts">
            <h2>Latest Posts</h2>
            <div className="posts-grid">
                {posts.map((post) => (
                    <div key={post.id} className="post-card">
                        <h3>{post.title}</h3>
                        <p>{post.excerpt}</p>
                        <Link to={`/posts/${post.id}`} className="read-more">Read More</Link> {/* Use Link component */}
                    </div>
                ))}
            </div>
        </div>
    );
}

export default PostsSection;
