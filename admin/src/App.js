import logo from "./logo.svg";
import "./App.css";
import { BrowserRouter as Router, Switch, Route, Link } from "react-router-dom";
import { Login } from "./Components/Login/login";
import Forget from "./Components/Login/forget";
import { Home } from "./Components/Home/home";
import { Profile } from "./Components/Profile/profile";
import { ChangePassword } from "./Components/Changepassword/changepassword";
import { Category } from "./Components/Category/category";
import { Candidate } from "./Components/Candidate/candidate";
import { Viewcandidate } from "./Components/Candidate/viewcandidate";
import { Feedback } from "./Components/Feedback/feedback";
import { Ecategory } from "./Components/Ecategory/ecategory";
import { NetworkErrorcompoes } from "./Components/NetworkErrorcompoes";

function App() {
  return (
    <Router>
      <Switch>
        <Route exact path ="/">
          <Login />
        </Route>
        <Route  path ="/forget">
          <Forget />
        </Route>
        <Route  path ="/home">
          <Home />
        </Route>
        <Route  path ="/profile">
          <Profile />
        </Route>
        <Route  path ="/changepassword">
          <ChangePassword />
        </Route>
        <Route  path ="/category">
          <Category />
        </Route>
        <Route  path ="/ecategory">
          <Ecategory />
        </Route>
        <Route  path ="/candidate">
          <Candidate />
        </Route>
        <Route  path ="/viewcandidate">
          <Viewcandidate />
        </Route>
        <Route  path ="/feedback">
          <Feedback />
        </Route>

        <Route path="/NetworkErrorcompoes">
            <NetworkErrorcompoes />
        </Route>

      </Switch>
    </Router>
  );
}

export default App;
