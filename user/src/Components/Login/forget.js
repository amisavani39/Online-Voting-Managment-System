import React, { useState } from "react";
import axios from "axios";
import { Formik, Field, Form } from "formik";
import { ToastContainer, Zoom, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useHistory } from "react-router-dom/cjs/react-router-dom.min";

export const Forget = () => {
  const [getfeild, setfeild] = useState(false);
  const [getempid, setempid] = useState("");
  const history = useHistory();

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
    <>
      <Formik
        initialValues={{
          email: "",
          mno: "",
        }}
        onSubmit={async (values) => {
          console.log(values);
          axios
            .post("http://localhost:3000/user_login/forgetpass", values)
            .then((res) => {
              console.log(res);
              setempid(res.data.data._id);
              setfeild(true);
            })
            .catch((error) => {
              console.log(error);
            });
        }}
      >
        <Form className="p-5">
          <div className="form-group mb-4">
            <Field
              type="email"
              name="email"
              id="email"
              className="form-control"
              placeholder="Email Address"
              required="true"
            />
          </div>
          <div className="form-group mb-4">
            <Field
              type="number"
              name="mno"
              id="mno"
              placeholder="Mobile No"
              className="form-control"
              required="true"
            />
          </div>
          <div className="text-center">
            <button className="btn btn-dark" type="submit">
              Submit
            </button>
          </div>
        </Form>
      </Formik>
      <div style={{ display: getfeild === false ? "none" : "block" }}>
        <Formik
          initialValues={{
            password: "",
          }}
          onSubmit={async (values) => {
            console.log(values);
            axios
              .put(
                `http://localhost:3000/user_login/update/${getempid}`,
                values
              )
              .then((res) => {
                console.log(res);
                notify(res.data.status);
                history.push("/");
              })
              .catch((error) => {
                notify("Error occurred", "error");
              });
          }}
        >
          <Form className="p-5">
            <div className="form-group mb-4">
              <Field
                type="password"
                name="password"
                id="password"
                placeholder="enter a new password"
                required="true"
                className="form-control"
              />
            </div>
            <div className="text-center">
              <button className="btn btn-dark" type="submit">
                Submit
              </button>
            </div>
          </Form>
        </Formik>
      </div>
    </>
  );
};



// import React, { useState } from "react";
// import axios from "axios";
// import { Formik, Field, Form } from "formik";
// import { ToastContainer, Zoom, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import { useHistory } from "react-router-dom/cjs/react-router-dom.min";

// export const Forget = () => {
//   const [getfeild, setfeild] = useState(false);
//   const [getempid, setempid] = useState("");
//   const history = useHistory();

//   const notify = (message, type = "success") => {
//     toast[type](message, {
//       position: "bottom-center",
//       autoClose: 5000,
//       hideProgressBar: false,
//       closeOnClick: true,
//       pauseOnHover: true,
//       draggable: true,
//       progress: undefined,
//       theme: "colored",
//       transition: Zoom,
//     });
//   };

//   return (
//     <>
//       <Formik
//         initialValues={{
//           email: "",
//           mno: "",
//         }}
//         onSubmit={async (values) => {
//           console.log(values);
//           axios
//             .post("http://localhost:3000/user_login/forgetpass", values)
//             .then((res) => {
//               console.log(res);
//               setempid(res.data.data._id);
//               setfeild(true);
//             })
//             .catch((error) => {
//               console.log("error");
//             });
//         }}
//       >
//         <Form className="p-5">
//           <div className="form-group  mt-3">
//             <Field
//               type="email"
//               name="email"
//               id="email"
//               className="form-control"
//               placeholder="Email Address"
//               required="true"
//             />
//           </div>

//           <div className="form-group  mt-3">
//             <Field
//               type="tel"
//               name="mno"
//               id="mno"
//               className="form-control"
//               placeholder="Mobile No"
//               required="true"
//             />
//           </div>

//           <div className="text-center mt-5">
//             <button className="btn btn-dark" type="submit">
//               Submit
//             </button>
//           </div>
//         </Form>
//       </Formik>

//       <div style={{ display: getfeild === false ? "none" : "block" }}>
//         <Formik
//           initialValues={{
//             password: "",
//           }}
//           onSubmit={async (values) => {
//             console.log(values);
//             axios
//               .put(
//                 `http://localhost:3000/user_login/update/${getempid}`,
//                 values
//               )
//               .then((res) => {
//                 console.log(res);
//                 notify(res.data.status);
//                 history.push("/");
//               })
//               .catch((error) => {
//                 console.log(error);
//                 notify("Error occurred", "error");
//               });
//           }}
//         >
//           <Form className="p-5">
//             <div className="form-group  mt-3">
//               <Field
//                 type="password"
//                 name="password"
//                 placeholder="Enter Your new Password"
//                 className="form-control"
//                 required=""
//               />
//             </div>

//             <div className="text-center mt-5">
//               <button className="btn btn-dark" type="submit">
//                 Submit
//               </button>
//             </div>
//           </Form>
//         </Formik>
//       </div>

//       <ToastContainer
//         position="bottom-center"
//         autoClose={5000}
//         hideProgressBar={false}
//         newestOnTop={false}
//         closeOnClick
//         rtl={false}
//         pauseOnFocusLoss
//         draggable
//         pauseOnHover
//         theme="light"
//         transition={Zoom}
//       />
//     </>
//   );
// };