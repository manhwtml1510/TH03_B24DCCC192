import { NavLink, useNavigate } from "react-router-dom";
import "../css/Navbar.css";

export const Navbar = () => {
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <div className="navbar-logo" onClick={() => navigate("/")}>
        <span>Quản lý bài viết</span>
      </div>
      <div className="navbar-links">
        <NavLink
          to="/"
          end
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Trang chủ
        </NavLink>
        <NavLink
          to="/create"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Viết bài
        </NavLink>
      </div>
    </nav>
  );
};
