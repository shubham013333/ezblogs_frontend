import React, { useState } from 'react';
import axios from 'axios';
import './styles/HeroSection.css';

function HeroSection() {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [messageType, setMessageType] = useState(''); // 'success' or 'error'

    const handleSubscribe = async (e) => {
        e.preventDefault();
        setMessage('');
        setMessageType('');

        try {
            const response = await axios.post('http://localhost:8000/api/subscribe/', { email });
            setMessage(response.data.message);
            setMessageType('success');
        } catch (error) {
            if (error.response && error.response.data && error.response.data.email) {
                setMessage(`Error: ${error.response.data.email[0]}`);
            } else {
                setMessage('Subscription failed. Please try again.');
            }
            setMessageType('error');
        }

        setEmail(''); // Clear the input field
    };

    return (
        <div className="hero-section">
            <div className="hero-content">
                <h1 className="home-heading">Coder10x</h1>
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

                    {/* Message UI */}
                    {message && (
                        <p
                            className={`subscription-message ${
                                messageType === 'success' ? 'success' : 'error'
                            }`}
                        >
                            {message}
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}

export default HeroSection;
