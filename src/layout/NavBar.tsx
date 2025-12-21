import { FaEdit } from "react-icons/fa";
import { Link, NavLink } from "react-router";

const NavBar = () => {
  return (
    <header className="bg-blue-900 text-white p-4 sticky top-0 z-30">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-3xl font-semibold">
          <Link to="/">Workopia</Link>
        </h1>
        <nav className="flex items-center gap-4">
          <NavLink to="/auth/Login" className="text-white hover:underline">
            Login
          </NavLink>
          <NavLink to="/auth/register" className="text-white hover:underline">
            Register
          </NavLink>
          <Link
            to="/jobs/create"
            className="bg-yellow-500 hover:bg-yellow-600 text-black md:px-4 px-2 py-2 rounded hover:shadow-md transition duration-300 flex items-center gap-2"
          >
            <FaEdit  className="md:flex hidden"/> Post a Job
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default NavBar;
