import React from "react";
import { useHistory } from "react-router-dom/cjs/react-router-dom.min";
import { CgProfile } from "react-icons/cg";

export const Header = () => {
  const history = useHistory();

  return (
    <nav className="navbar" style={{ backgroundColor: "black" }}>
      <div className="container-fluid">
        {/* Clickable Online Voting Management System */}
        <span
          className="navbar-brand"
          style={{ color: "white", cursor: "pointer" }}
          onClick={() => history.push("/home")}
        >
          Online Voting Management System
        </span>

        {/* Profile Icon */}
        <div style={{ color: "white", fontSize: "35px" }}>
          <CgProfile
            style={{ cursor: "pointer" }}
            onClick={() => history.push("/profile")}
          />
        </div>
      </div>
    </nav>
  );
};
