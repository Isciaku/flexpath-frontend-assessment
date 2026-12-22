import{ Link, useLocation} from "react-router-dom";

//404 page: handles invalid routes and helps users navigate back to the application

function NotFound(){
  const location = useLocation();

  return(
    <main className = "container mt-5 text-center">
      <h1 className = "display-2 pb-5 fw-bold">404 - Page Not Found</h1>
      <p className = "text-danger pb-5 display-6">
        Invalid path: {location.pathname}
      </p>
      <p className="display-5 fw-normal">That page does not exist in this application.</p>
      <p className = "display-6 pt-3">Choose a page below to get back on track.</p>
      <div className = "d-flex justify-content-center gap-3 pt-2">
        <Link to = "/" className="btn btn-primary px-5 py-3 fw-bold">
          Home
        </Link>
        <Link to = "/search" className="btn btn-outline-secondary px-5 py-3 fw-bold">
          Search Dataset
        </Link>
      </div>
    </main>
  );
}

export default NotFound;