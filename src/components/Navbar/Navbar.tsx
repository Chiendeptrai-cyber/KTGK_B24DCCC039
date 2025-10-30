import { Link, NavLink } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          MyBlog
        </Link>
        <ul className="nav-menu">
          <li className="nav-item">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? 'nav-link active' : 'nav-link'
              }
              end 
            >
              Trang chủ
            </NavLink>
          </li>
        </ul>
        <Link to="/create" className="btn btn-primary">
          Viết bài mới
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;