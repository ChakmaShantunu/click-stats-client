import React, { useEffect, useState } from 'react';

const Dashboard = () => {
    const [stats, setStats] = useState({ amazon: 0, walmart: 0 });
    const [loading, setLoading] = useState(true);

    const fetchStats = async () => {
        try {
            const baseUrl = import.meta.env.VITE_API_URL
            const res = await fetch(`${baseUrl}/stats`);
            const data = await res.json();
            setStats(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchStats();
        const interval = setInterval(fetchStats, 3000);
        return () => clearInterval(interval);
    }, []);

    const boxes = [
        { id: 1, title: 'Amazon', value: stats.amazon },
        { id: 2, title: 'Walmart', value: stats.walmart }
    ];

    return (
        <div className='space-y-6 p-6'>
            {
                loading ? (<p>Loading ...</p>) : (<div className='flex gap-6 flex-wrap'>
                    {boxes.map(box => (
                        <div key={box.id} className='border border-gray-300 rounded-lg p-6 flex-1 min-w-[250px] shadow-md hover:shadow-lg transition flex justify-between'>
                            <div>
                                <h2 className='text-xl font-semibold mb-2'>{box.title}</h2>
                                <p className='text-3xl font-bold mb-2'>{box.value}</p>
                            </div>
                        </div>
                    ))}
                </div>)
            }

        </div>
    )
}

export default Dashboard;
