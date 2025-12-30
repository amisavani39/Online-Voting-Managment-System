import React, { useState } from "react";
import { Header } from "../header";
import { Footer } from "../footer";
import "react-toastify/dist/ReactToastify.css";
import { ErrorMessage, Field, Form, Formik } from "formik";
import axios from "axios";
import * as Yup from "yup";
import { ToastContainer, Zoom, toast } from "react-toastify";
import { NetworkErrorcompoes } from "../NetworkErrorcompoes";

const FeedbackSchema = Yup.object().shape({
  name: Yup.string().min(2, "Too Short!").max(70, "Too Long!").required("Required"),
  profession: Yup.string().min(2, "Too Short!").max(1000, "Too Long!").required("Required"),
  message: Yup.string().min(2, "Too Short!").max(1000, "Too Long!").required("Required"),
});

export const Feedback = () => {
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false); // page-level loader
  const [error, setError] = useState(false); // network error state

  const handleImageChange = (e) => setImage(e.target.files[0]);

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

  // 🔴 Show network error page
  if (error) return <NetworkErrorcompoes />;

  return (
    <div>
      {loading && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(255,255,255,0.7)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999,
          }}
        >
          <div className="spinner-border text-dark" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      )}

      <Header />
      <div className="row mt-3 mx-3 mb-5" style={{ marginTop: "50px", paddingTop: "50px" }}>
        <div className="col-md-3">
          <div style={{ marginTop: 50, marginLeft: 10, fontSize: "150px" }} className="text-center">
            <i className="fa-solid fa-comments"></i>
          </div>
        </div>
        <div className="col-md-9 justify-content-center">
          <Formik
            initialValues={{ name: "", image: "", message: "", profession: "" }}
            validationSchema={FeedbackSchema}
            onSubmit={async (values, { resetForm }) => {
              setLoading(true);
              const formData = new FormData();
              formData.append("name", values.name);
              formData.append("image", image);
              formData.append("message", values.message);
              formData.append("profession", values.profession);

              try {
                const res = await axios.post("http://localhost:3000/feedback/add", formData);
                notify(res.data.status);
                resetForm();
                setError(false);
              } catch (err) {
                console.error(err);
                setError(true);
                notify(err.response?.data?.message || "Server error occurred!", "error");
              } finally {
                setLoading(false);
              }
            }}
          >
            {({ setFieldValue }) => (
              <div className="card card-custom pb-0">
                <div className="card-body m-5 mx-5">
                  <Form>
                    <div className="row mb-4">
                      <div className="col">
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
                      <div className="col">
                        <Field type="text" name="name" className="form-control" placeholder="Enter Your Name" />
                        <ErrorMessage name="name" component="div" className="text-danger" />
                      </div>
                      <div className="col">
                        <Field type="text" name="profession" className="form-control" placeholder="Enter Your Profession" />
                        <ErrorMessage name="profession" component="div" className="text-danger" />
                      </div>
                    </div>

                    <div className="row mb-4">
                      <div className="col">
                        <Field as="textarea" name="message" className="form-control" rows={5} placeholder="Enter your Message" />
                        <ErrorMessage name="message" component="div" className="text-danger" />
                      </div>
                    </div>

                    <div className="col-lg-12 d-flex justify-content-center">
                      <button className="btn btn-dark" type="submit" disabled={loading}>
                        Submit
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
