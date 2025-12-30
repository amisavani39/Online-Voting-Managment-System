import React, { useEffect, useState } from "react";
import { Header } from "../header";
import { Footer } from "../footer";
import axios from "axios";
import { ToastContainer, Zoom, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Field, Form, Formik } from "formik";
import { Categorycardprops } from "./categorycardprops";
import { Sidebar } from "../sidebar";
import { NetworkErrorcompoes } from "../NetworkErrorcompoes";

export const Category = () => {
  const [getdata, setdata] = useState([]);
  const [showPopup, setShowPopup] = useState(false);
  const [getdata1, setdata1] = useState({ name: "" });
  const [getempid, setempid] = useState();
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true); // 🔹 loader state

  const togglePopup1 = () => setShowPopup(!showPopup);

  useEffect(() => {
    setLoading(true); // start loader
    axios
      .get("http://localhost:3000/category/view")
      .then((res) => {
        setdata(res.data.data);
        setError(false);
        setLoading(false); // stop loader
      })
      .catch((err) => {
        console.error(err);
        setError(true);
        setLoading(false); // stop loader even on error
      });
  }, []);

  const delhandel = (id) => {
    axios
      .delete(`http://localhost:3000/category/delete/${id}`)
      .then((res) => {
        notify(res.data.status);
        setdata((prev) => prev.filter((item) => item._id !== id));
        setError(false);
      })
      .catch((err) => {
        console.error(err);
        setError(true);
      });
  };

  const togglePopup = (id) => {
    setempid(id);
    setShowPopup(true);
    axios
      .get(`http://localhost:3000/category/show/${id}`)
      .then((res) => {
        setdata1(res.data.data);
        setError(false);
      })
      .catch((err) => {
        console.error(err);
        setError(true);
      });
  };

  const notify = (message, type = "success") => {
    toast[type](message, {
      position: "bottom-center",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "colored",
      transition: Zoom,
    });
  };

  // 🔴 if network error occurs
  if (error) {
    return <NetworkErrorcompoes />;
  }

  // 🔹 show loader while fetching
  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: "80vh" }}>
        <div className="spinner-border text-dark" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Sidebar
        category={
          <>
            <Header />
            <div>
              <div className="text-center wow fadeInUp mb-5 mt-5" data-wow-delay="0.1s">
                <h2 className="heading">CATEGORY</h2>
                <a>
                  <i
                    className="fa-solid fa-square-plus"
                    onClick={togglePopup1}
                    style={{ fontSize: "150%", color: "black" }}
                  ></i>
                </a>
              </div>

              {showPopup && (
                <div className="container-fluid" style={{ padding: "0px" }}>
                  <div className="popup">
                    <div className="popup-inner">
                      <div className="d-flex justify-content-md-end">
                        <a onClick={() => setShowPopup(false)}>
                          <i
                            className="fa-regular fa-circle-xmark"
                            style={{ fontSize: "150%", color: "black" }}
                          ></i>
                        </a>
                      </div>

                      <Formik
                        initialValues={getdata1}
                        enableReinitialize={true}
                        onSubmit={async (values) => {
                          try {
                            if (getempid) {
                              const res = await axios.put(
                                `http://localhost:3000/category/update/${getempid}`,
                                values
                              );
                              setShowPopup(false);
                              notify(res.data.status);
                            } else {
                              const res = await axios.post(
                                "http://localhost:3000/category/add",
                                values
                              );
                              setShowPopup(false);
                              notify(res.data.status);
                            }
                            setError(false);
                          } catch (err) {
                            console.error(err);
                            setError(true);
                            notify(
                              err.response?.data?.message ||
                                "Server error occurred!",
                              "error"
                            );
                          }
                        }}
                      >
                        <Form>
                          <div className="form_wrap">
                            <div className="form_item">
                              <label className="form-label">Category :</label>
                              <Field
                                type="text"
                                name="name"
                                className="form-control"
                                placeholder="name"
                              />
                            </div>
                          </div>
                          <div className="d-grid gap-2 d-md-flex justify-content-center mt-5">
                            <button className="btn btn-dark" type="submit">
                              Submit
                            </button>
                          </div>
                        </Form>
                      </Formik>
                    </div>
                  </div>
                </div>
              )}

              <div className="table-responsive" style={{ marginBottom: "100px" }}>
                <table className="table table-light table-hover">
                  <thead>
                    <tr className="table-dark text-center">
                      <th>Counter</th>
                      <th>Name</th>
                      <th>Update</th>
                      <th>Delete</th>
                    </tr>
                  </thead>
                  <tbody className="text-center">
                    {getdata.map((el, index) => (
                      <Categorycardprops
                        key={el._id}
                        counter={index + 1}
                        name={el.name}
                        update={
                          <button
                            className="btn btn-warning"
                            onClick={() => togglePopup(el._id)}
                          >
                            Update
                          </button>
                        }
                        delete={
                          <button
                            className="btn btn-danger"
                            onClick={() => delhandel(el._id)}
                          >
                            Delete
                          </button>
                        }
                      />
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <Footer />
          </>
        }
      />

      <ToastContainer
        position="bottom-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Zoom}
      />
    </div>
  );
};
