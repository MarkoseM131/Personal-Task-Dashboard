import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const TaskDetail = () => {
    const { id } = useParams();
    const [task, setTask] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`https://jsonplaceholder.typicode.com/todos/${id}`)
            .then((res) => res.json())
            .then((data) => {
                setTask(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return (
            <div className="flex justify-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    if (!task) {
        return <div className="text-center py-20">Task not found</div>;
    }

    return (
        <div className="container mx-auto p-4 max-w-2xl">
            <Link
                to="/tasks"
                className="inline-flex items-center text-blue-600 hover:underline mb-6"
            >
                &larr; Back to Tasks
            </Link>
            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
                <div className="mb-4">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Task ID: {task.id}</span>
                </div>
                <h2 className="text-2xl font-bold mb-4 capitalize text-gray-800">{task.title}</h2>
                <div className="flex items-center space-x-2">
                    <span className="text-gray-600">Status:</span>
                    <span className={`font-semibold ${task.completed ? 'text-green-600' : 'text-yellow-600'}`}>
                        {task.completed ? 'Completed' : 'Pending'}
                    </span>
                </div>
                <div className="mt-8 pt-6 border-t border-gray-100 italic text-gray-500">
                    User Account ID: {task.userId}
                </div>
            </div>
        </div>
    );
};

export default TaskDetail;
