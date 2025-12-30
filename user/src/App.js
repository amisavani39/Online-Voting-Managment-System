import logo from "./logo.svg";
import "./App.css";
import { BrowserRouter as Router, Switch, Route, Link } from "react-router-dom";
import { Login } from "./Components/Login/login";
import { Home } from "./Components/Home/home";
import { Forget } from "./Components/Login/forget";
import { Profile } from "./Components/Profile/profile";
import { Givevote } from "./Components/Home/givevote";
import { ChangePassword } from "./Components/Changepassword/changepassword";
import { Feedback } from "./Components/Feedback/feedback";
import { NetworkErrorcompoes } from "./Components/NetworkErrorcompoes";


function App() {
  return (
    <Router>
      <Switch>
        <Route exact path="/">
          <Login />
        </Route>

        <Route path="/home">
          <Home />
        </Route>
        <Route path="/forget">
          <Forget />
        </Route>
        <Route path="/profile">
          <Profile />
        </Route>
        <Route path="/changepassword">
          <ChangePassword />
        </Route>
        <Route path="/givevote:cat?">
          <Givevote />
        </Route>
        <Route path="/feedback">
          <Feedback/>
        </Route>
        <Route path="/NetworkErrorcompoes">
            <NetworkErrorcompoes />
        </Route>
        
      </Switch>
    </Router>
  );
}

export default App;
