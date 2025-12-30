import React, { useEffect, useState } from "react";
import { Header } from "../header";
import { Footer } from "../footer";
import axios from "axios";
import CountUp from "react-countup";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Pie,
  PieChart,
  Tooltip,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { Sidebar } from "../sidebar";
import { Usercardprops } from "./usercardprops";
import { NetworkErrorcompoes } from "../NetworkErrorcompoes";

export const Home = () => {
  // states
  const [getuser, setuser] = useState([]);
  const [getcandidate, setcandidate] = useState([]);
  const [getvoter, setvoter] = useState([]);
  const [getparty, setparty] = useState([]);
  const [votersByCandidate, setVotersByCandidate] = useState([]);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true); // 🔹 loader state

  // Fetch all APIs
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [voterRes, userRes, candidateRes, partyRes] = await Promise.all([
          axios.get("http://localhost:3000/voteruser/view"),
          axios.get("http://localhost:3000/user_login/view"),
          axios.get("http://localhost:3000/voteradmin/view"),
          axios.get("http://localhost:3000/category/view"),
        ]);

        const voterData = voterRes.data.data;
        setvoter(voterData);

        const candidateVoterCount = voterData.reduce((acc, voter) => {
          const { cname } = voter;
          if (cname) acc[cname] = (acc[cname] || 0) + 1;
          return acc;
        }, {});

        const pieChartData = Object.keys(candidateVoterCount).map((cname) => ({
          name: cname,
          value: candidateVoterCount[cname],
        }));

        setVotersByCandidate(pieChartData);
        setuser(userRes.data.data);
        setcandidate(candidateRes.data.data);
        setparty(partyRes.data.data);

        setError(false);
      } catch (err) {
        setError(true);
      } finally {
        setLoading(false); // 🔹 hide loader
      }
    };

    fetchData();
  }, []);

  // totals
  const totaluser = getuser.length;
  const totalcandidate = getcandidate.length;
  const totalvoter = getvoter.length;
  const totalparty = getparty.length;

  const data = [
    { name: "Users", number: totaluser },
    { name: "Candidates", number: totalcandidate },
    { name: "Votes", number: totalvoter },
    { name: "Parties", number: totalparty },
  ];

  // pagination
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 5;
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = getuser.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(totaluser / usersPerPage);

  const handlePageChange = (pageNumber) => setCurrentPage(pageNumber);

  // 🔴 Network error
  if (error) return <NetworkErrorcompoes />;

  // 🔹 Loader
  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{height: "80vh"}}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  // ✅ Normal page rendering
  return (
    <div>
      <Sidebar
        home={
          <>
            <Header />
            <div>
              {/* Summary Cards */}
              <div className="d-flex indexcard text-white" style={{ justifyContent: "space-evenly" }}>
                {/* Users */}
                <div className="card1 d-flex justify-content-evenly" style={{ backgroundColor: "#1338BE" }}>
                  <div className="row">
                    <div className="col-md-6" style={{ fontSize: "20px" }}>
                      <b>Total Users <br /><CountUp start={0} end={totaluser} duration={4} /></b>
                    </div>
                    <div className="col-md-6 d-flex justify-content-center align-items-center" style={{ fontSize: "50px" }}>
                      <i className="fa-solid fa-user"></i>
                    </div>
                  </div>
                </div>

                {/* Candidate */}
                <div className="card1 d-flex justify-content-evenly" style={{ backgroundColor: "#FFAA1D" }}>
                  <div className="row">
                    <div className="col-md-6" style={{ fontSize: "20px" }}>
                      <b>Total Candidates <br /><CountUp start={0} end={totalcandidate} duration={4} /></b>
                    </div>
                    <div className="col-md-6 d-flex justify-content-center align-items-center" style={{ fontSize: "50px" }}>
                      <i className="fa-solid fa-user-tie"></i>
                    </div>
                  </div>
                </div>

                {/* Votes */}
                <div className="card1 d-flex justify-content-evenly" style={{ backgroundColor: "#C51E3A" }}>
                  <div className="row">
                    <div className="col-md-6" style={{ fontSize: "20px" }}>
                      <b>Total Votes <br /><CountUp start={0} end={totalvoter} duration={4} /></b>
                    </div>
                    <div className="col-md-6 d-flex justify-content-center align-items-center" style={{ fontSize: "50px" }}>
                      <i className="fa-solid fa-users"></i>
                    </div>
                  </div>
                </div>

                {/* Parties */}
                <div className="card1 d-flex justify-content-evenly" style={{ backgroundColor: "#028A0F" }}>
                  <div className="row">
                    <div className="col-md-6" style={{ fontSize: "20px" }}>
                      <b>Total Parties <br /><CountUp start={0} end={totalparty} duration={4} /></b>
                    </div>
                    <div className="col-md-6 d-flex justify-content-center align-items-center" style={{ fontSize: "50px" }}>
                      <i className="fa-solid fa-bell-concierge"></i>
                    </div>
                  </div>
                </div>
              </div>

              {/* Charts */}
              <div className="container d-flex justify-content-center align-items-center" style={{ marginTop: "40px" }}>
                <div className="container-fluid">
                  <div className="d-flex justify-content-center align-items-stretch flex-wrap">
                    {/* Bar Chart */}
                    <div className="reports">
                      <ResponsiveContainer width={500} height={400}>
                        <BarChart data={data}>
                          <XAxis dataKey="name" stroke="#00008b" />
                          <YAxis />
                          <Tooltip />
                          <CartesianGrid stroke="#ccc" strokeDasharray="5 5" />
                          <Bar dataKey="number" barSize={30} fill="#ff6347">
                            {data.map((entry, index) => (
                              <Cell key={index} fill={["#003366","#004D99","#0066CC","#4394E5","#92C5F9"][index%5]} />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>

                    {/* Pie Chart */}
                    <div className="reports">
                      <ResponsiveContainer width={500} height={400}>
                        <PieChart>
                          <Pie data={votersByCandidate} dataKey="value" nameKey="name" label>
                            {votersByCandidate.map((entry, index) => (
                              <Cell key={index} fill={["#42B4E6","#5EC5E9","#FFD232","#F89C1C","#E75B1E"][index%5]} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              </div>

              {/* User Table */}
              <center><h2>User Details</h2></center>
              <div className="table-responsive">
                <table className="table table-light table-hover">
                  <thead>
                    <tr className="table-dark text-center">
                      <th>Counter</th>
                      <th>Name</th>
                      <th>Mobile No</th>
                      <th>Email</th>
                    </tr>
                  </thead>
                  <tbody className="text-center">
                    {currentUsers.map((el, index) => (
                      <Usercardprops key={el._id} counter={indexOfFirstUser+index+1} name={el.name} mno={el.mno} email={el.email} />
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="pagination justify-content-center">
                <button onClick={() => handlePageChange(currentPage-1)} className="btn btn-sm btn-outline-dark" disabled={currentPage===1}>Previous</button>
                {[...Array(totalPages)].map((_, pageIndex) => (
                  <button key={pageIndex} onClick={() => handlePageChange(pageIndex+1)} className={`btn btn-sm ${currentPage===pageIndex+1?"btn-dark":"btn-outline-dark"}`}>{pageIndex+1}</button>
                ))}
                <button onClick={() => handlePageChange(currentPage+1)} className="btn btn-sm btn-outline-dark" disabled={currentPage===totalPages}>Next</button>
              </div>
            </div>
            <Footer />
          </>
        }
      />
    </div>
  );
};
