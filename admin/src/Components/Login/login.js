import React, { useState } from "react";
import * as Yup from "yup";
import { ToastContainer, Zoom, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { ErrorMessage, Field, Form, Formik } from "formik";
import axios from "axios";
import { useHistory } from "react-router-dom/cjs/react-router-dom.min";

const SignupSchema = Yup.object().shape({
  name: Yup.string()
    .min(2, "It Accepts minimum 2 characters!")
    .max(100, "It Accepts maximum 100 characters!")
    .required("Required"),
  email: Yup.string().email("Invalid email").required("Required"),
  password: Yup.string().required("Required"),
  mno: Yup.string().required("Required"),
});

const LoginSchema = Yup.object().shape({
  email: Yup.string().email("Invalid email").required("Required"),
  password: Yup.string().required("Required"),
});

export const Login = () => {
  const [isSignup, setIsSignup] = useState(false);
  const [image, setImage] = useState(null);
  const history = useHistory();

  const handleToggle = () => {
    setIsSignup(!isSignup);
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

  return (
    <div>
      <div className="container">
        <div className="login-container-wrapper clearfix">
          <div className="logo">
            <i className="fa fa-sign-in" />
          </div>

          {isSignup && (
            <Formik
              initialValues={{
                image: "",
                name: "",
                mno: "",
                email: "",
                password: "",
              }}
              validationSchema={SignupSchema}
              onSubmit={async (values, { resetForm }) => {
                const formData = new FormData();
                formData.append("image", image);
                formData.append("name", values.name);
                formData.append("mno", values.mno);
                formData.append("email", values.email);
                formData.append("password", values.password);
                axios
                  .post("http://localhost:3000/admin_login/add", formData)
                  .then((res) => {
                    console.log(res);
                    notify(res.data.status);
                    resetForm();
                  })
                  .catch((error) => {
                    console.log(error);
                    notify("Error occurred", "error");
                  });
              }}
            >
              <Form className="form-horizontal login-form">
                <div className="form-group relative">
                  <input
                    type="file"
                    name="file"
                    placeholder="file"
                    required=""
                    onChange={(e) => setImage(e.target.files[0])}
                  />
                </div>
                <div className="form-group relative mt-3">
                  <Field
                    type="text"
                    name="name"
                    placeholder="User name"
                    className="form-control input-lg"
                    required=""
                  />
                  <ErrorMessage name="name" />
                </div>
                <div className="form-group relative mt-3">
                  <Field
                    type="tel"
                    name="mno"
                    placeholder="Mobile No"
                    className="form-control input-lg"
                    required=""
                  />
                  <ErrorMessage name="mno" />
                </div>
                <div className="form-group relative mt-3">
                  <Field
                    type="email"
                    name="email"
                    placeholder="Email"
                    className="form-control input-lg"
                    required=""
                  />
                  <ErrorMessage name="email" />
                </div>
                <div className="form-group relative mt-3">
                  <Field
                    type="password"
                    name="password"
                    placeholder="Password"
                    className="form-control input-lg"
                    required=""
                  />
                  <ErrorMessage name="password" />
                </div>
                <div className="form-group text-center mt-3">
                  <button
                    type="submit"
                    className="btn btn-success btn-lg btn-block"
                  >
                    Sign Up
                  </button>
                </div>
                <div className="d-flex justify-content-between mt-3">
                  <label
                    onClick={() => {
                      history.push("/forget");
                    }}
                    style={{ cursor: "pointer" }}
                  >
                    Forget Password ?
                  </label>
                  <label onClick={handleToggle} style={{ cursor: "pointer" }}>
                    Login
                  </label>
                </div>
              </Form>
            </Formik>
          )}

          {!isSignup && (
            <Formik
              initialValues={{
                email: "",
                password: "",
              }}
              validationSchema={LoginSchema}
              onSubmit={async (values, { resetForm }) => {
                axios
                  .post("http://localhost:3000/admin_login/login", values)
                  .then((res) => {
                    console.log(res);
                    sessionStorage.setItem("admintoken", res.data.token);
                    localStorage.setItem("adminid", res.data.data._id);
                    notify(res.data.status);
                    history.push("/home");
                    resetForm();
                  })
                  .catch((error) => {
                    console.log(error);
                    notify("Data will not match", "error");
                  });
              }}
            >
              <Form className="form-horizontal login-form">
                <div className="form-group relative mt-3">
                  <Field
                    type="email"
                    name="email"
                    placeholder="Email"
                    className="form-control input-lg"
                    required=""
                  />
                  <ErrorMessage name="email" />
                </div>
                <div className="form-group relative mt-3">
                  <Field
                    type="password"
                    name="password"
                    placeholder="Password"
                    className="form-control input-lg"
                    required=""
                  />
                  <ErrorMessage name="password" />
                </div>
                <div className="form-group text-center mt-3">
                  <button
                    type="submit"
                    className="btn btn-success btn-lg btn-block"
                  >
                    Login
                  </button>
                </div>
                <div className="d-flex justify-content-between mt-3">
                  <label
                    onClick={() => {
                      history.push("/forget");
                    }}
                    style={{ cursor: "pointer" }}
                  >
                    Forget Password ?
                  </label>
                  <label onClick={handleToggle} style={{ cursor: "pointer" }}>
                    Create Your Account?
                  </label>
                </div>
              </Form>
            </Formik>
          )}
        </div>
      </div>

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
