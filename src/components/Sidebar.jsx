// src/components/Sidebar.jsx
import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Sidebar({ links }) {
  const location = useLocation();

  return (
    <div className="bg-light border-end vh-100 p-3" style={{ minWidth: "200px" }}>
      <ul className="nav flex-column">
        {links.map((link, index) => (
          <li className="nav-item mb-1" key={index}>
            <Link
              className={`nav-link ${location.pathname === link.path ? "active fw-bold" : ""}`}
              to={link.path}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
