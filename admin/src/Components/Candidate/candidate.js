import React, { useEffect, useState } from "react";
import { Header } from "../header";
import { Footer } from "../footer";
import axios from "axios";
import { ToastContainer, Zoom, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { ErrorMessage, Field, Form, Formik } from "formik";
import { Candidatecardprops } from "./candidatecardprops";
import { useHistory } from "react-router-dom/cjs/react-router-dom.min";
import { Sidebar } from "../sidebar";
import { NetworkErrorcompoes } from "../NetworkErrorcompoes"; // network error component

export const Candidate = () => {
  const history = useHistory();
  const [getdata, setdata] = useState([]);
  const [image, setImage] = useState(null);
  const [showPopup, setShowPopup] = useState(false);
  const [categories, setCategories] = useState([]);
  const [ecategories, setEcategories] = useState([]);
  const [loading, setLoading] = useState(true); // loader state
  const [error, setError] = useState(false); // network error state
  const [formSubmitting, setFormSubmitting] = useState(false); // loader for form submission

  const [getdata1, setdata1] = useState({
    image: "",
    name: "",
    gender: "",
    category: "",
    ecategory: "",
    year: "",
  });
  const [getempid, setempid] = useState();

  const togglePopup1 = () => setShowPopup(!showPopup);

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

  const handleImageChange = (e) => setImage(e.target.files[0]);

  // Fetch candidates and categories
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [catRes, eCatRes, candidateRes] = await Promise.all([
          axios.get("http://localhost:3000/voteradmin/viewcategory"),
          axios.get("http://localhost:3000/voteradmin/viewecategory"),
          axios.get("http://localhost:3000/voteradmin/view"),
        ]);

        setCategories(catRes.data.data.map((c) => c.name));
        setEcategories(eCatRes.data.data.map((ec) => ec.ename));
        setdata(candidateRes.data.data);
        setError(false);
      } catch (err) {
        console.error(err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const delhandel = (id) => {
    axios
      .delete(`http://localhost:3000/voteradmin/delete/${id}`)
      .then((res) => {
        notify(res.data.status);
        setdata((prev) => prev.filter((item) => item._id !== id));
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
      .get(`http://localhost:3000/voteradmin/show/${id}`)
      .then((res) => {
        setdata1(res.data.data);
        setError(false);
      })
      .catch((err) => {
        console.error(err);
        setError(true);
      });
  };

  // 🔴 Show network error page
  if (error) return <NetworkErrorcompoes />;

  // 🔹 Show loader while fetching data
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
        candidate={
          <>
            <Header />
            <div>
              <div className="text-center wow fadeInUp mb-5 mt-5" data-wow-delay="0.1s">
                <h2 className="heading">CANDIDATE</h2>
                <a>
                  <i
                    className="fa-solid fa-square-plus"
                    onClick={togglePopup1}
                    style={{ fontSize: "150%", color: "black" }}
                  ></i>
                </a>
              </div>

              {/* Popup Form */}
              {showPopup && (
                <div className="container-fluid" style={{ padding: 0 }}>
                  <div className="popup">
                    <div className="popup-inner">
                      <div className="d-flex justify-content-md-end">
                        <a onClick={() => setShowPopup(false)}>
                          <i className="fa-regular fa-circle-xmark" style={{ fontSize: "150%", color: "black" }}></i>
                        </a>
                      </div>
                      <Formik
                        initialValues={getdata1}
                        enableReinitialize
                        onSubmit={async (values) => {
                          const formData = new FormData();
                          formData.append("image", image);
                          formData.append("name", values.name);
                          formData.append("gender", values.gender);
                          formData.append("category", values.category);
                          formData.append("ecategory", values.ecategory);
                          formData.append("year", values.year);

                          setFormSubmitting(true);
                          try {
                            if (getempid) {
                              const res = await axios.put(
                                `http://localhost:3000/voteradmin/update/${getempid}`,
                                formData
                              );
                              notify(res.data.status);
                            } else {
                              const res = await axios.post(
                                "http://localhost:3000/voteradmin/add",
                                formData
                              );
                              notify(res.data.status);
                            }
                            setShowPopup(false);
                            setError(false);
                          } catch (err) {
                            console.error(err);
                            setError(true);
                            notify(err.response?.data?.message || "Server error occurred!", "error");
                          } finally {
                            setFormSubmitting(false);
                          }
                        }}
                      >
                        {({ setFieldValue, handleChange, values, errors }) => (
                          <Form>
                            {/* Image */}
                            <div className="form_item">
                              <label className="form-label">Image:</label>
                              <input
                                type="file"
                                name="image"
                                className="form-control"
                                onChange={(e) => {
                                  handleImageChange(e);
                                  setFieldValue("image", e.target.files[0]);
                                }}
                              />
                            </div>
                            {/* Name */}
                            <div className="form_item">
                              <label className="form-label">Name:</label>
                              <Field type="text" name="name" className="form-control" />
                            </div>
                            {/* Gender */}
                            <div className="form_item">
                              <label className="form-label">Gender:</label>
                              <div>
                                <label>
                                  <Field type="radio" name="gender" value="male" /> Male
                                </label>
                                <label>
                                  <Field type="radio" name="gender" value="female" /> Female
                                </label>
                              </div>
                            </div>
                            {/* Category */}
                            <div className="form_item">
                              <label className="form-label">Category:</label>
                              <Field as="select" name="category" className="form-control">
                                <option value="">Select Category</option>
                                {categories.map((cat, i) => (
                                  <option key={i} value={cat}>{cat}</option>
                                ))}
                              </Field>
                              <ErrorMessage name="category" />
                            </div>
                            {/* Election Category */}
                            <div className="form_item">
                              <label className="form-label">Election Category:</label>
                              <Field as="select" name="ecategory" className="form-control">
                                <option value="">Select Election Category</option>
                                {ecategories.map((ec, i) => (
                                  <option key={i} value={ec}>{ec}</option>
                                ))}
                              </Field>
                              <ErrorMessage name="ecategory" />
                            </div>
                            {/* Year */}
                            <div className="form_item">
                              <label className="form-label">Year:</label>
                              <Field type="text" name="year" className="form-control" />
                            </div>

                            <div className="d-grid gap-2 d-md-flex justify-content-center mt-3">
                              <button className="btn btn-dark" type="submit" disabled={formSubmitting}>
                                {formSubmitting && (
                                  <span className="spinner-border spinner-border-sm me-2"></span>
                                )}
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

              {/* Candidate Cards */}
              <div className="container text-center" style={{ marginBottom: "100px" }}>
                <div className="row row-cols-1 row-cols-md-3 g-4">
                  {getdata.map((el) => (
                    <Candidatecardprops
                      key={el._id}
                      image={"http://localhost:3000/images/" + el.image}
                      name={el.name}
                      gender={el.gender}
                      category={el.category}
                      ecategory={el.ecategory}
                      year={el.year}
                      view={
                        <button
                          className="btn btn-dark"
                          onClick={() =>
                            history.push({
                              pathname: "/viewcandidate",
                              search: `?name=${encodeURIComponent(el.name)}`,
                            })
                          }
                        >
                          View Vote
                        </button>
                      }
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
                </div>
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
