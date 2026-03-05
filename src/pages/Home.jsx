import { useState, useEffect } from 'react';

const Home = () => {
    const [advice, setAdvice] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('https://api.adviceslip.com/advice')
            .then((res) => res.json())
            .then((data) => {
                setAdvice(data.slip.advice);
                setLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    return (
        <div className="flex flex-col items-center justify-center min-h-[70vh] p-4 text-center">
            <h2 className="text-3xl font-bold mb-6 text-gray-800">Welcome to Your Dashboard</h2>
            <div className="bg-white p-8 rounded-xl shadow-lg max-w-lg w-full border-t-4 border-blue-500">
                <h3 className="text-sm font-semibold text-blue-500 uppercase tracking-wider mb-4">Daily Advice</h3>
                {loading ? (
                    <div className="flex items-center justify-center py-4">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
                    </div>
                ) : (
                    <p className="text-xl italic text-gray-700">"{advice}"</p>
                )}
            </div>
        </div>
    );
};

export default Home;
