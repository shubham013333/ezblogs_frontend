



import React, { useState } from 'react';

const BubbleSort = () => {
    const [array, setArray] = useState('');
    const [sortedArray, setSortedArray] = useState([]);

    const handleSort = async () => {
        try {
            const response = await fetch('http://127.0.0.1:8000/api/ visualizer/bubble-sort/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ array }),
            });
            const data = await response.json();
            setSortedArray(data.sortedArray);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    return (
        <div>
            <h1>Bubble Sort Visualizer</h1>
            <input
                type="text"
                value={array}
                onChange={(e) => setArray(e.target.value)}
                placeholder="Enter numbers separated by commas"
            />
            <button onClick={handleSort}>Sort</button>
            {sortedArray.length > 0 && (
                <div>
                    <h2>Sorted Array:</h2>
                    <p>{sortedArray.join(', ')}</p>
                </div>
            )}
        </div>
    );
};

export default BubbleSort;
