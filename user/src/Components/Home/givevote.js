import React, { useState } from "react";
import { Header } from "../header";
import { Footer } from "../footer";
import { useLocation, useHistory } from "react-router-dom";
import { ErrorMessage, Field, Form, Formik } from "formik";
import { ToastContainer, Zoom, toast } from "react-toastify";
import * as Yup from "yup";
import axios from "axios";
import "react-toastify/dist/ReactToastify.css";

export const Givevote = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const history = useHistory();
  const [image, setImage] = useState(null);

  const name = queryParams.get("name") || "";
  const category = queryParams.get("category") || "";

  const handleImageChange = (e) => setImage(e.target.files[0]);

  const validationSchema = Yup.object({
    name: Yup.string().required("Name is required"),
    ano: Yup.string()
      .matches(/^\d{12}$/, "Aadhar number must be exactly 12 digits")
      .required("Aadhar number is required"),
    gender: Yup.string().required("Gender is required"),
    year: Yup.number()
      .min(18, "You must be at least 18 years old")
      .required("Age is required"),
  });

  const notify = (message, type = "success") => {
    toast[type](message, {
      position: "bottom-center",
      autoClose: 4000,
      theme: "colored",
      transition: Zoom,
    });
  };

  return (
    <div>
      <Header />
      <div className="row mx-3 mb-5" style={{ marginTop: 25 }}>
        <div className="col-md-12 justify-content-center">
          <Formik
            initialValues={{
              image: "",
              name: "",
              ano: "",
              gender: "",
              cname: name,
              category: category,
              year: "",
            }}
            validationSchema={validationSchema}
            enableReinitialize={true}
            onSubmit={async (values, { resetForm, setSubmitting }) => {
              const formData = new FormData();
              formData.append("image", image);
              formData.append("name", values.name);
              formData.append("ano", values.ano);
              formData.append("gender", values.gender);
              formData.append("cname", values.cname);
              formData.append("category", values.category);
              formData.append("year", values.year);

              try {
                const res = await axios.post(
                  "http://localhost:3000/voteruser/add",
                  formData
                );
                notify(res.data.message || "Vote submitted successfully!");

                // ✅ Update localStorage with this voted candidate
                const prevVotes = JSON.parse(
                  localStorage.getItem("votedCandidates") || "[]"
                );
                prevVotes.push(values.cname);
                // After successful submission
                localStorage.setItem("votedCandidate", values.cname); // ✅ mark user as voted

                resetForm();
                setTimeout(() => history.push("/home"), 2000);
              } catch (error) {
                const message =
                  error.response?.data?.message || "Network or server error!";
                notify(message, "error");
              } finally {
                setSubmitting(false);
              }
            }}
          >
            {({ setFieldValue, isSubmitting }) => (
              <div className="card pb-0">
                <div className="card-body m-5 mx-5">
                  <Form>
                    <div className="row mb-4">
                      <div className="col-12">
                        <b>
                          <label>Image :</label>
                        </b>
                        <input
                          type="file"
                          name="image"
                          className="form-control text-black"
                          onChange={(e) => {
                            handleImageChange(e);
                            setFieldValue("image", e.target.files[0]);
                          }}
                        />
                      </div>
                    </div>

                    <div className="row mb-4">
                      <div className="col-6">
                        <b>
                          <label>Name :</label>
                        </b>
                        <Field
                          type="text"
                          name="name"
                          className="form-control text-black"
                          placeholder="Enter Your Name"
                        />
                        <ErrorMessage
                          name="name"
                          component="div"
                          className="text-danger"
                        />
                      </div>
                      <div className="col-6">
                        <b>
                          <label>Aadharcard No :</label>
                        </b>
                        <Field
                          type="text"
                          name="ano"
                          className="form-control text-black"
                          placeholder="Enter 12-digit Aadhar Number"
                        />
                        <ErrorMessage
                          name="ano"
                          component="div"
                          className="text-danger"
                        />
                      </div>
                    </div>

                    <div className="row mb-4">
                      <div className="col-6">
                        <b>
                          <label>Gender :</label>
                        </b>
                        <div className="d-flex">
                          <div className="form-check me-3">
                            <Field
                              type="radio"
                              name="gender"
                              value="male"
                              className="form-check-input"
                            />
                            <label className="form-check-label">Male</label>
                          </div>
                          <div className="form-check">
                            <Field
                              type="radio"
                              name="gender"
                              value="female"
                              className="form-check-input"
                            />
                            <label className="form-check-label">Female</label>
                          </div>
                        </div>
                        <ErrorMessage
                          name="gender"
                          component="div"
                          className="text-danger"
                        />
                      </div>
                      <div className="col-6">
                        <b>
                          <label>Age :</label>
                        </b>
                        <Field
                          type="number"
                          name="year"
                          className="form-control text-black"
                          placeholder="Enter Your Age"
                        />
                        <ErrorMessage
                          name="year"
                          component="div"
                          className="text-danger"
                        />
                      </div>
                    </div>

                    <div className="row mb-4">
                      <div className="col-6">
                        <b>
                          <label>Candidate Name :</label>
                        </b>
                        <Field
                          type="text"
                          name="cname"
                          className="form-control text-black"
                          readOnly
                        />
                      </div>
                      <div className="col-6">
                        <b>
                          <label>Party Name :</label>
                        </b>
                        <Field
                          type="text"
                          name="category"
                          className="form-control text-black"
                          readOnly
                        />
                      </div>
                    </div>

                    <div className="text-center">
                      <button
                        type="submit"
                        className="btn btn-dark"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? "Submitting..." : "Submit Vote"}
                      </button>
                    </div>
                  </Form>
                </div>
              </div>
            )}
          </Formik>
        </div>
      </div>

      <Footer />
      <ToastContainer
        position="bottom-center"
        autoClose={4000}
        hideProgressBar={false}
        pauseOnHover
        theme="light"
        transition={Zoom}
      />
    </div>
  );
};
