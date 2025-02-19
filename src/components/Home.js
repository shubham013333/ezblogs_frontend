import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Footer from './styles/Footer';
import { Link } from 'react-router-dom'; // Import Link for navigation
import './styles/Home.css';
import { marked } from 'marked';

function Home() {
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const response = await axios.get('http://127.0.0.1:8000/api/posts/');
                setPosts(response.data);
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };

        fetchPosts();
    }, []);

    return (
        <div className="home-container">
            <h1 className="home-heading">Welcome to Our Blog</h1>
            <p className="home-paragraph">This is the 'Who We Are?' section where we introduce our blog and its purpose.</p>
            <div className="posts-container">
                {posts.length > 0 ? (
                    posts.map(post => (
                        <div key={post.id} className="post">
                            <h2 className="post-title">{post.title}</h2>
                            <div
                                className="post-content"
                                dangerouslySetInnerHTML={{ __html: marked(post.content) }}
                            ></div>
                            <p className="post-date">Published on {new Date(post.published_date).toLocaleDateString()}</p>
                            <Link to={`/posts/${post.title}`} className="read-more">Read More</Link> {/* Link to PostDetails */}
                        </div>
                    ))
                ) : (
                    <p>No posts available.</p>
                )}
            </div>
           <Footer/>
        </div>
    );
}

export default Home;
