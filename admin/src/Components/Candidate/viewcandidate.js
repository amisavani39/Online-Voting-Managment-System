

import React, { useEffect, useState } from "react";
import { Header } from "../header";
import { Footer } from "../footer";
import axios from "axios";
import { useLocation } from "react-router-dom";
import { Sidebar } from "../sidebar";

export const Viewcandidate = () => {
  const [votes, setVotes] = useState([]);
  const [candidateName, setCandidateName] = useState("");
  const location = useLocation();

  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const name = queryParams.get("name");
    setCandidateName(name);

    if (name) {
      axios
        .get(
          `http://localhost:3000/voteruser/votes?candidate=${encodeURIComponent(
            name
          )}`
        )
        .then((response) => {
          setVotes(response.data.data);
        })
        .catch((error) => {
          console.error("Error fetching votes:", error);
        });
    }
  }, [location.search]);



  return (
    <div>
      <Sidebar

        viewcandidate={
          <>
            <Header />
            <div className="container text-center mt-5">
              <h2>Votes for {candidateName}</h2>
              <table className="table mt-4">
                <thead className="bg-dark text-light">
                  <tr>
                    <th>Image</th>
                    <th>Voter id</th>
                    <th>Name</th>
                    <th>Addharcard no</th>
                    <th>Gender</th>
                    <th>Category</th>
                  </tr>
                </thead>
                <tbody>
                  {votes.length ? (
                    votes.map((vote, index, el) => (
                      <tr key={index}>
                        <td>
                          <img
                            src={`http://localhost:3000/images/${vote.image}`}
                            alt={vote.name}
                            style={{
                              width: "100px",
                              height: "100px",
                              objectFit: "cover",
                            }}
                          />
                        
                        </td>
                        <td>{vote.voterid}</td>
                        <td>{vote.name}</td>
                        <td>{"********" + vote.ano.slice(-4)}</td>
                        <td>{vote.gender}</td>
                        <td>{vote.category}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6">No votes found for this candidate.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <Footer />

          </>
        }
      />
    </div>
  );
};
