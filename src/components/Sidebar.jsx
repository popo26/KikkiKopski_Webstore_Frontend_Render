import { NavLink } from "react-router-dom";
import MyUpBtn from "./MyUpBtn";

export default function Sidebar() {
  return (
    <>
      <MyUpBtn />

      <ul className="nav nav-tabs">
        <li className="nav-item">
          <NavLink className="nav-link text-secondary" to="/dashboard">
            Dashboard
          </NavLink>
        </li>

        <li className="nav-item">
          <NavLink className="nav-link text-secondary" to="/project/create">
            Create Project
          </NavLink>
        </li>

        <li className="nav-item">
          <NavLink className="nav-link text-secondary" to="/user/profile">
            Profile
          </NavLink>
        </li>

        <li className="nav-item">
          <NavLink className="nav-link text-secondary" to="/user/settings">
            Settings
          </NavLink>
        </li>
      </ul>
    </>
  );
}
