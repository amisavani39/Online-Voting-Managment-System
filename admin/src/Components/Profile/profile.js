import React, { useEffect, useState } from "react";
import { Header } from "../header";
import { Footer } from "../footer";
import { useHistory } from "react-router-dom/cjs/react-router-dom.min";
import axios from "axios";
import { Sidebar } from "../sidebar";


export const Profile = () => {
  const history = useHistory();
  const [getdata, setdata] = useState([]);

  useEffect(() => {
    axios
      .get(
        `http://localhost:3000/admin_login/show/${localStorage.getItem(
          "adminid"
        )}`
      )
      .then((res) => {
        setdata(res.data.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, [getdata]);

  const logout = () => {
    history.push("/");
    localStorage.clear();
    sessionStorage.clear();
  };

  return (
    <div>
      <Sidebar
        profile={
          <>
            <Header />
            <>
              <div className="containerprofile" style={{marginTop:"50px"}}>
                <div className="card-container">
                  <img
                    className="round"
                    style={{ height: "200px", width: "200px" }}
                    src={"http://localhost:3000/images/" + getdata.image}
                    alt="user"
                  />
                  <h3>{getdata.name}</h3>
                  <h6>{getdata.email}</h6>
                  <p>{getdata.mno}</p>

                  <button
                    type="button"
                    className="btn btn-success"
                    onClick={() => logout()}
                  >
                    Logout
                  </button>
                  <br />
                  <br />
                  <a
                    onClick={() => {
                      history.push("/changepassword");
                    }}
                  >
                    Change Password !
                  </a>
                </div>
              </div>
            </>

            <Footer />

          </>
        }
      />
    </div>
  );
};
