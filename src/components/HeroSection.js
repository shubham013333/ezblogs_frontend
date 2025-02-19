import React, { useState } from 'react';
import axios from 'axios';
import './styles/HeroSection.css';

function HeroSection() {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');  // To display success/failure messages

    const handleSubscribe = async (e) => {
        e.preventDefault();
        try {
            // Make a POST request to the Django backend
            const response = await axios.post('http://localhost:8000/api/subscribe/', { email });
            setMessage(response.data.message);  // Show success message from the server
        } catch (error) {
            setMessage('Subscription failed. Please try again.');
        }
        setEmail('');  // Clear the input field after submission
    };

    return (
        <div className="hero-section">
            <div className="hero-content">
                <h1 className="home-heading">Coder10x    </h1>
                <p className="home-paragraph">Insightful Reads, Anytime, Anywhere. Discover Your Next Favorite Blog!</p>
                
                <div className="subscription-container">
                    <h2 className="subscription-heading">Subscribe for Updates</h2>
                    <form className="subscription-form" onSubmit={handleSubscribe}>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <button type="submit">Subscribe</button>
                    </form>
                    {message && <p className="subscription-message">{message}</p>}  {/* Display success/failure messages */}
                </div>
            </div>
        </div>
    );
}

export default HeroSection;
