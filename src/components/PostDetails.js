import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import './styles/PostDetails.css';
function PostDetails() {
    const { id } = useParams();  // Get the post ID from the URL
    const [post, setPost] = useState(null);  // Store the post data
    const [loading, setLoading] = useState(true);  // Handle loading state

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const response = await axios.get(`http://127.0.0.1:8000/api/posts/${id}/`);
                console.log('API Response:', response.data);  // Log API response
                setPost(response.data);
            } catch (error) {
                console.error('Error fetching post:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchPost();
    }, [id]);

    if (loading) {
        return <div>Loading...</div>;  // Show a loading indicator
    }

    if (!post) {
        return <div>Post not found.</div>;  // Handle the case where the post isn't found
    }

    console.log('Post:', post);  // Log post data

    return (
        <div className="post-details">
            <h2>{post.title}</h2>
            <div dangerouslySetInnerHTML={{ __html: post.content }} />  {/* Display post content */}
            <p className="post-date">Published on {new Date(post.published_date).toLocaleDateString()}</p>
        </div>
        
 
    );
   
}

export default PostDetails;
