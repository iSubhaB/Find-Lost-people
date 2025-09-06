import * as React from "react";
import { useState } from "react";

export const Donation: React.FC = () => {
  const [donorName, setDonorName] = useState("");
  const [referenceNo, setReferenceNo] = useState("");
  const [screenshot, setScreenshot] = useState<File | null>(null);
  const [message, setMessage] = useState("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setScreenshot(e.target.files?.[0] || null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!referenceNo && !screenshot) {
      setMessage("⚠️ Please provide either a reference number or upload a screenshot.");
      return;
    }

    // Simulate API call (can integrate axios here)
    setMessage("✅ Thank you! Your donation details have been submitted.");
    setDonorName("");
    setReferenceNo("");
    setScreenshot(null);
  };

  return (
    <div className="container mt-5">
      {/* Heading */}
      <div className="text-center mb-5">
        <h1 className="fw-bold text-success">💙 Support Us</h1>
        <p className="text-muted fs-5">
          Your contribution helps us reunite missing persons with their families.
        </p>
      </div>

      <div className="row justify-content-center g-4">
        {/* Bank Details */}
        <div className="col-md-6">
          <div className="card shadow border-0">
            <div className="card-header bg-success text-white fw-bold">
              Bank Transfer Details
            </div>
            <div className="card-body">
              <p><strong>Bank Name:</strong> State Bank of India</p>
              <p><strong>Account Holder:</strong> Missing Person Foundation</p>
              <p><strong>Account Number:</strong> 123456789012</p>
              <p><strong>IFSC Code:</strong> SBIN0001234</p>
              <p><strong>Branch:</strong> Connaught Place, New Delhi</p>
            </div>
          </div>
        </div>

        {/* QR Code & UPI */}
        <div className="col-md-6">
          <div className="card shadow border-0 text-center">
            <div className="card-header bg-info text-white fw-bold">
              Donate via UPI
            </div>
            <div className="card-body">
              <p className="mb-3">Scan the QR code below to donate instantly:</p>
              <img
                src="https://api.qrserver.com/v1/create-qr-code/?data=upi://pay?pa=missingfund@upi&size=200x200"
                alt="UPI QR Code"
                className="img-fluid mb-3"
              />
              <p><strong>UPI ID:</strong> <span className="text-primary">missingfund@upi</span></p>
            </div>
          </div>
        </div>
      </div>

      {/* Donation Proof Section */}
      <div className="row justify-content-center mt-5">
        <div className="col-md-8">
          <div className="card shadow border-0">
            <div className="card-header bg-warning fw-bold">
              Upload Donation Proof
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit} className="row g-3">
                <div className="col-md-6">
                  <label className="form-label">Your Name</label>
                  <input
                    type="text"
                    className="form-control"
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    placeholder="Enter your name"
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Reference / Transaction No</label>
                  <input
                    type="text"
                    className="form-control"
                    value={referenceNo}
                    onChange={(e) => setReferenceNo(e.target.value)}
                    placeholder="Enter reference number"
                  />
                </div>

                <div className="col-12">
                  <label className="form-label">Upload Screenshot</label>
                  <input
                    type="file"
                    className="form-control"
                    accept="image/*"
                    onChange={handleFileChange}
                  />
                </div>

                <div className="col-12">
                  <button type="submit" className="btn btn-success w-100">
                    Submit Donation Proof
                  </button>
                </div>
              </form>

              {message && (
                <div className="alert alert-info mt-3 text-center">
                  {message}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

