import React, { useEffect, useState } from "react";
import { Header } from "../header";
import { Footer } from "../footer";
import axios from "axios";
import { ToastContainer, Zoom, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Field, Form, Formik } from "formik";
import { Ecategorycardprops } from "./ecategorycardprops";
import { Sidebar } from "../sidebar";
import { NetworkErrorcompoes } from "../NetworkErrorcompoes";

export const Ecategory = () => {
  const [getdata, setdata] = useState([]);
  const [showPopup, setShowPopup] = useState(false);
  const [getdata1, setdata1] = useState({ ename: "" });
  const [getempid, setempid] = useState();
  const [loading, setLoading] = useState(true); // loader for list
  const [formLoading, setFormLoading] = useState(false); // loader for form submission
  const [error, setError] = useState(false); // network error

  const togglePopup1 = () => setShowPopup(!showPopup);

  // Fetch e-category data
  useEffect(() => {
    setLoading(true);
    axios
      .get("http://localhost:3000/ecategory/view")
      .then((res) => {
        setdata(res.data.data);
        setError(false);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError(true);
        setLoading(false);
      });
  }, []);

  const delhandel = (id) => {
    axios
      .delete(`http://localhost:3000/ecategory/delete/${id}`)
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
      .get(`http://localhost:3000/ecategory/show/${id}`)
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

  if (error) return <NetworkErrorcompoes />;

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
        ecategory={
          <>
            <Header />
            <div>
              <div className="text-center wow fadeInUp mb-5 mt-5" data-wow-delay="0.1s">
                <h2 className="heading">ELECTION CATEGORY</h2>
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
                          <i className="fa-regular fa-circle-xmark" style={{ fontSize: "150%", color: "black" }}></i>
                        </a>
                      </div>

                      <Formik
                        initialValues={getdata1}
                        enableReinitialize={true}
                        onSubmit={async (values) => {
                          setFormLoading(true); // start form loader
                          try {
                            if (getempid) {
                              const res = await axios.put(`http://localhost:3000/ecategory/update/${getempid}`, values);
                              notify(res.data.status);
                            } else {
                              const res = await axios.post("http://localhost:3000/ecategory/add", values);
                              notify(res.data.status);
                            }
                            setShowPopup(false);
                            setError(false);
                          } catch (err) {
                            console.error(err);
                            setError(true);
                            notify(err.response?.data?.message || "Server error occurred!", "error");
                          } finally {
                            setFormLoading(false); // stop form loader
                          }
                        }}
                      >
                        {({ handleSubmit }) => (
                          <Form onSubmit={handleSubmit}>
                            <div className="form_wrap">
                              <div className="form_item">
                                <label className="form-label">Election Category :</label>
                                <Field type="text" name="ename" className="form-control" placeholder="name" />
                              </div>
                            </div>
                            <div className="d-grid gap-2 d-md-flex justify-content-center mt-5">
                              <button className="btn btn-dark" type="submit" disabled={formLoading}>
                                {formLoading ? (
                                  <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                                ) : null}
                                Submit
                              </button>
                            </div>
                          </Form>
                        )}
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
                      <th>Election Name</th>
                      <th>Update</th>
                      <th>Delete</th>
                    </tr>
                  </thead>
                  <tbody className="text-center">
                    {getdata.map((el, index) => (
                      <Ecategorycardprops
                        key={el._id}
                        counter={index + 1}
                        ename={el.ename}
                        update={
                          <button className="btn btn-warning" onClick={() => togglePopup(el._id)}>
                            Update
                          </button>
                        }
                        delete={
                          <button className="btn btn-danger" onClick={() => delhandel(el._id)}>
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
