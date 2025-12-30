import React, { useEffect, useState } from "react";
import { Header } from "../header";
import { Footer } from "../footer";
import axios from "axios";
import { Feedbackcardprops } from "./feedbackcardprops";
import { Sidebar } from "../sidebar";
import { NetworkErrorcompoes } from "../NetworkErrorcompoes"; // network error component

export const Feedback = () => {
  const [feedbackData, setFeedbackData] = useState([]);
  const [loading, setLoading] = useState(true); // loader state
  const [error, setError] = useState(false); // network error state

  useEffect(() => {
    const fetchFeedback = async () => {
      try {
        const res = await axios.get("http://localhost:3000/feedback/view");
        setFeedbackData(res.data.data);
        setError(false);
      } catch (err) {
        console.error("Error fetching feedback:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchFeedback();
  }, []);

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
        feedback={
          <>
            <Header />
            <div className="container mb-5">
              <div className="container text-center">
                <br />
                <h2>FEEDBACK</h2>
                <br />
                <div className="row row-cols-1 row-cols-md-3 g-4">
                  {feedbackData.length > 0 ? (
                    feedbackData.map((feedback) => (
                      <Feedbackcardprops
                        key={feedback._id}
                        image={"http://localhost:3000/images/" + feedback.image}
                        name={feedback.name}
                        profession={feedback.profession}
                        message={feedback.message}
                      />
                    ))
                  ) : (
                    <p>No feedback available.</p>
                  )}
                </div>
              </div>
            </div>
            <Footer />
          </>
        }
      />
    </div>
  );
};
