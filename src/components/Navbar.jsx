function Navbar() {
    return (
        <nav className="bg-gray-900 text-white p-4">
            <div className=".container flex items-center justify-between mx-5">
                <h1 className="text-2xl font-bold">My website</h1>
                <ul className="flex space-x-6">
                    <li>
                        <a href="" className="hover:text-blue-400">Home</a>
                    </li>
                    <li>
                        <a href="" className="hover:text-blue-400">About</a></li>
                    <li>
                        <a href="" className="hover:text-blue-400">Services</a>
                    </li>
                    <li>
                        <a href="" className="hover:text-blue-400">Contact</a>
                    </li>
                </ul>
            </div>

        </nav>
    );
}
export default Navbar;