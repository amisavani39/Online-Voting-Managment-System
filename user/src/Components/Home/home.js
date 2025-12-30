import React, { useEffect, useState } from "react";
import { Header } from "../header";
import { Footer } from "../footer";
import axios from "axios";
import { Candidatecardprops } from "./candidatecardprops";
import { useHistory } from "react-router-dom";
import { NetworkErrorcompoes } from "../NetworkErrorcompoes";

export const Home = () => {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const history = useHistory();

  // ✅ Check if user already voted
  const [hasVoted, setHasVoted] = useState(() => {
    return localStorage.getItem("votedCandidate") ? true : false;
  });

  const fetchData = async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await axios.get("http://localhost:3000/voteradmin/view");
      setCandidates(res.data.data || []);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching candidates:", err);
      setError(true);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleVoteClick = (candidate) => {
    history.push(
      `/givevote?name=${encodeURIComponent(candidate.name)}&category=${encodeURIComponent(
        candidate.category
      )}&year=${encodeURIComponent(candidate.year)}`
    );
  };

  if (error) return <NetworkErrorcompoes onRetry={fetchData} />;

  if (loading)
    return (
      <div style={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column" }}>
        <div className="spinner-border text-dark" role="status" />
        <p className="mt-3">Loading candidates...</p>
      </div>
    );

  return (
    <div>
      <Header />
      <div className="container text-center mt-5">
        <div className="row row-cols-1 row-cols-md-3 g-4">
          {candidates.map((candidate, index) => (
            <Candidatecardprops
              key={index}
              image={`http://localhost:3000/images/${candidate.image}`}
              name={candidate.name}
              gender={candidate.gender}
              category={candidate.category}
              ecategory={candidate.ecategory}
              year={candidate.year}
              view={
                <button
                  className={`btn ${hasVoted ? "btn-secondary" : "btn-dark"}`}
                  onClick={() => handleVoteClick(candidate)}
                  disabled={hasVoted} // ✅ disable all if user has voted
                >
                  {hasVoted ? "Vote Submitted" : "Give Vote"}
                </button>
              }
            />
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};
