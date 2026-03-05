import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav className="bg-blue-600 p-4 text-white shadow-md">
            <div className="container mx-auto flex justify-between items-center">
                <h1 className="text-xl font-bold">Task Dashboard</h1>
                <div className="space-x-4">
                    <Link to="/" className="hover:text-blue-200">Home</Link>
                    <Link to="/tasks" className="hover:text-blue-200">Tasks</Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
