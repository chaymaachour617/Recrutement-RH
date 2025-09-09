import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./views/Home";
import Contact from "./views/Contact";
import Jobdetail from "./views/Jobdetail";
import Joblist from "./views/Joblist";
import Layout from "./views/Layout";
import About from "./views/About";
import Login from "./views/Login";
import Register from "./views/Register";
import Forget from "./views/Forget";
import Reset from "./views/Reset";
import Offrebycategory from "./views/Offrebycategory";
import CandidateList from "./views/CandidateList";
import InterviewList from "./views/InterviewList";
import Myaccount from "./views/Myaccount";
import Category from "./views/Categories";


function App() {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Home />}>

          <Route path='/' element={<Layout />} />
          <Route path='/category' element={<Category />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/jobdetail/:id' element={<Jobdetail />} />
          <Route path='/joblist' element={<Joblist />} />
          <Route path='/candidatureList' element={<CandidateList />} />
          <Route path='/interviewList' element={<InterviewList />} />
          <Route path='/myaccount' element={<Myaccount />} />
          <Route path='/category' element={<Category />} />


          <Route path='/about' element={<About />} />
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />
          <Route path='/forget' element={<Forget />} />
          <Route path='auth/reset/:token' element={<Reset />} />
          <Route path='/category/:id' element={<Offrebycategory />} />


        </Route>




      </Routes>
    </Router>

  );
}

export default App;
