import { Link } from 'react-router-dom';

const TaskCard = ({ task }) => {
    return (
        <div className="border border-gray-200 p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow bg-white">
            <h3 className="text-lg font-semibold capitalize mb-2">{task.title}</h3>
            <div className="flex justify-between items-center">
                <span className={`px-2 py-1 rounded text-sm ${task.completed ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                    {task.completed ? 'Completed' : 'Pending'}
                </span>
                <Link
                    to={`/tasks/${task.id}`}
                    className="text-blue-600 hover:underline text-sm font-medium"
                >
                    View Details
                </Link>
            </div>
        </div>
    );
};

export default TaskCard;
