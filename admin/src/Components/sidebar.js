import { useState } from "react"
import { useHistory } from "react-router-dom/cjs/react-router-dom.min";
import { TiThMenu } from "react-icons/ti";
import { FaWindowClose } from "react-icons/fa";
import { IoMdHome } from "react-icons/io";
import { IoLogOut } from "react-icons/io5";
import { BiSolidCategory } from "react-icons/bi";
import { IoPeople } from "react-icons/io5";
import { VscFeedback } from "react-icons/vsc";

export const Sidebar = (props) => {
    const [getvalue, setvalue] = useState(true);
    const history = useHistory();
    return (
        <div>
            <div className="sidebar" style={{ width: getvalue ? "13%" : "4%" }}>
                <div
                    className="logo-details data"
                    style={{ display: "flex", justifyContent: "flex-end" }}
                >
                    <div>
                        <i
                            onClick={() => {
                                setvalue(false);
                            }}
                            style={{ display: getvalue ? "block" : "none" }}
                            id="btn"
                        >
                            <FaWindowClose />
                        </i>
                    </div>
                    <div
                        className="logo-details"
                        style={{ display: "flex", justifyContent: "right" }}
                    >
                        <i
                            onClick={() => {
                                setvalue(true);
                            }}
                            style={{
                                display: getvalue ? "none" : "block",
                                cursor: "pointer",
                            }}
                        >
                            <TiThMenu />
                        </i>
                    </div>
                </div>

                <ul className="nav-list" style={{ flex: 1 }}>
                    <li>
                        <li onClick={() => history.push("/home")}>
                            <i>
                                <IoMdHome />
                            </i>
                            <span className="links_name">Home</span>
                        </li>
                        <span className="tooltip">Home</span>
                    </li>

                    <li>
                        <li onClick={() => history.push("/category")}>
                            <i>
                                <BiSolidCategory />
                            </i>
                            <span className="links_name">Category</span>
                        </li>
                        <span className="tooltip">Category</span>
                    </li>

                    <li>
                        <li onClick={() => history.push("/ecategory")}>
                            <i>
                                <IoPeople />
                            </i>
                            <span className="links_name">Elecation Category</span>
                        </li>
                        <span className="tooltip">Elecation Category</span>
                    </li>


                    <li>
                        <li onClick={() => history.push("/candidate")}>
                            <i>
                                <IoPeople />
                            </i>
                            <span className="links_name">Candidate</span>
                        </li>
                        <span className="tooltip">Candidate</span>
                    </li>


                   

                    <li>
                        <li onClick={() => history.push("/feedback")}>
                            <i>
                                <VscFeedback />
                            </i>
                            <span className="links_name">Feedback</span>
                        </li>
                        <span className="tooltip">Feedback</span>
                    </li>
                </ul>


                <div
                    className="logout"
                    style={{ position: "absolute", bottom: 0, width: "100%" }}
                >

                    <li>
                        <li onClick={() => history.push("/")}>
                            <i>
                                <IoLogOut />
                            </i>{" "}
                            <span className="links_name">Logout</span>
                        </li>
                        <span className="tooltip">Logout</span>
                    </li>
                </div>
            </div>

            <div className="main-part" style={{ width: getvalue ? "87%" : "96%" }}>
                <div className="main">
                    {props.home}
                    {props.category}
                    {props.ecategory}
                    {props.candidate}
                    {props.feedback}
                    {props.profile}
                    {props.viewcandidate}
                </div>
            </div>
        </div>
    )
}