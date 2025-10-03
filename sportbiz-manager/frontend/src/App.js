import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Home from './pages/Home';
import Booking from './pages/Booking';
import MemberManagement from './pages/MemberManagement';
import AdminDashboard from './pages/AdminDashboard';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Login from './Login';
import Register from './Register';
import Logout from './Logout';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Switch>
          <Route path="/login" component={Login} />
          <Route path="/register" component={Register} />
          <Route path="/" exact component={Home} />
          <Route path="/booking" component={Booking} />
          <Route path="/members" component={MemberManagement} />
          <Route path="/admin" component={AdminDashboard} />
          <Route path="/logout" component={Logout} />
        </Switch>
        <Footer />
      </div>
    </Router>
  );
}

export default App;