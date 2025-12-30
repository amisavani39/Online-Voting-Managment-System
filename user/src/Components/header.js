import React from "react";
import { useHistory } from "react-router-dom/cjs/react-router-dom.min";

export const Header = () => {
  const history = useHistory();

  return (
    <div>
      <div className="wrap w-100">
        <div className="row align-items-center m-0 d-none d-md-flex">
          <div
            className="col-5 text-center py-3"
            style={{ backgroundColor: "black", cursor: "pointer" }}
            onClick={() => history.push("/home")}
          >
            <ul className="d-flex list-unstyled justify-content-center m-0">
              <li className="nav-item">
                <span className="nav-link text-white text-uppercase">
                  Online voting management system
                </span>
              </li>
            </ul>
          </div>
          <div className="col-2 bg-transparent px-3">
            <h1 className="text-center fw-bold figure-img text-dark">
              <i className="fa-solid fa-person-booth"></i>
            </h1>
          </div>
          <div
            className="col-5 text-center py-3"
            style={{ backgroundColor: "black" }}
          >
            <ul className="d-flex list-unstyled justify-content-center m-0">
              <li className="nav-item">
                <a
                  className="nav-link text-white"
                  href="#"
                  onClick={() => history.push("/home")}
                >
                  Home
                </a>
              </li>
              <li className="nav-item">
                <a
                  className="nav-link text-white"
                  href="#"
                  onClick={() => history.push("/feedback")}
                >
                  Feedback
                </a>
              </li>
              <li className="nav-item">
                <i
                  className="fa-solid fa-id-card-clip text-white"
                  onClick={() => history.push("/profile")}
                  style={{
                    fontSize: "40px",
                    cursor: "pointer",
                  }}
                ></i>
              </li>
            </ul>
          </div>
        </div>

        <nav
          className="navbar navbar-dark d-md-none"
          style={{ backgroundColor: "black" }}
        >
          <div className="container-fluid">
            <span
              className="navbar-brand"
              style={{ cursor: "pointer" }}
              onClick={() => history.push("/home")}
            >
              Online voting management system
            </span>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarSupportedContent"
              aria-controls="navbarSupportedContent"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon" />
            </button>
            <div
              className="collapse navbar-collapse"
              id="navbarSupportedContent"
            >
              <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                <li className="nav-item">
                  <a
                    className="nav-link active"
                    aria-current="page"
                    href="#"
                    onClick={() => history.push("/home")}
                  >
                    Home
                  </a>
                </li>
                <li className="nav-item">
                  <i
                    className="fa-solid fa-id-card-clip text-white"
                    onClick={() => history.push("/profile")}
                    style={{
                      fontSize: "40px",
                      cursor: "pointer",
                    }}
                  ></i>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
};
