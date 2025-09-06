import * as React from "react";
import { useNavigate } from "react-router-dom";

export const Home_Page: React.FC = () => {
  const navigate = useNavigate();

  const lostEntry = () => navigate("/lostentry");
  const findEntry = () => navigate("/findentry");
  const searchMissing = () => navigate("/search_missing");
  const donateUs = () => navigate("/donate_us");

  return (
    <div className="container mt-5">
      {/* Main Heading */}
      <div className="text-center mb-5">
        <h1 className="fw-bold text-danger">👥 MISSING PERSON PORTAL</h1>
        <p className="text-muted fs-5">
          Report, Search or Help find missing loved ones
        </p>
      </div>

      {/* Action Buttons */}
      <div className="row g-4 justify-content-center">
        <div className="col-md-6 col-lg-4">
          <div className="card shadow border-0 h-100">
            <div className="card-body text-center p-4">
              <h4 className="card-title text-primary fw-bold">Lost Someone?</h4>
              <p className="card-text text-muted">
                Register missing person details so others can help find them.
              </p>
              <button
                className="btn btn-primary w-100 py-2 fw-semibold"
                onClick={lostEntry}
              >
                Report Missing
              </button>
            </div>
          </div>
        </div>

        <div className="col-md-6 col-lg-4">
          <div className="card shadow border-0 h-100">
            <div className="card-body text-center p-4">
              <h4 className="card-title text-success fw-bold">Found Someone?</h4>
              <p className="card-text text-muted">
                Share details of a person you found to help reunite families.
              </p>
              <button
                className="btn btn-success w-100 py-2 fw-semibold"
                onClick={findEntry}
              >
                Report Found
              </button>
            </div>
          </div>
        </div>

        <div className="col-md-6 col-lg-4">
          <div className="card shadow border-0 h-100">
            <div className="card-body text-center p-4">
              <h4 className="card-title text-warning fw-bold">Search Missing</h4>
              <p className="card-text text-muted">
                Browse missing person reports and help identify someone.
              </p>
              <button
                className="btn btn-warning w-100 py-2 fw-semibold"
                onClick={searchMissing}
              >
                Search Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Support Section */}
      <div className="mt-5 text-center">
        <div className="p-4 bg-light rounded shadow-sm d-inline-block">
          <span className="fs-5 fw-semibold me-3">💙 Support Our Mission</span>
          <button
            className="btn btn-danger px-4 fw-bold"
            onClick={donateUs}
          >
            Donate
          </button>
        </div>
      </div>
    </div>
  );
};
