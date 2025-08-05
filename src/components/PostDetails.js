import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import './styles/PostDetails.css';

function PostDetails() {
    const { id } = useParams();
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const response = await axios.get(`http://127.0.0.1:8000/api/posts/${id}/`);
                setPost(response.data);
            } catch (error) {
                console.error('Error fetching post:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchPost();
    }, [id]);

    if (loading) return <div>Loading...</div>;
    if (!post) return <div>Post not found.</div>;

    return (
        <div className="post-details">
            <h1 className="post-title">{post.title}</h1>
            <div
                className="post-content"
                dangerouslySetInnerHTML={{ __html: post.content }}
            />
            <p className="post-date">
                Published on {new Date(post.published_date).toLocaleDateString()}
            </p>
        </div>
    );
}

export default PostDetails;
