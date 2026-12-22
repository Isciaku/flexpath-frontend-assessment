import { Link, Routes, Route } from "react-router-dom";
import Home from "./Home.jsx";
import Search from "./Search.jsx";
import NotFound from "./NotFound.jsx";
import { useState } from "react";

//Main application component: App manages navigation and preserves shared search results

function App() {
  //Store search results in App so they remain available when changing routes
  const [results, setResults] = useState([]);
  return (
    <div>

      {/*Make Navbar dark color and sticky*/}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">

        {/* left align navigation options*/}
        <div className="container-fluid justify-content-start">
          
          <Link to="/" className="navbar-brand ms-4 nav-link">
            User Behavior Data
          </Link>
          <div className = "navbar-nav">
            <Link to="/search" className="nav-link ms-4">
              Search Through Dataset
            </Link>
          </div>
        </div>  
      </nav>
      <hr />
  {/* React Router chooses which page to display without a full browser reload*/}
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/search" element={<Search results={results} setResults={setResults}/>} />
    <Route path="*" element={<NotFound />} />
  </Routes>
    </div>
  );
}
export default App;
