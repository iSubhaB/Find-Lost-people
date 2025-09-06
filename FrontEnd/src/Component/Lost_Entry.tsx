import * as React from "react";
import { useState } from "react";
import axios from "axios";

// 1. Interface for the form fields
interface Test {
  name: string;
  age: string;
  description: string;
  home_ps: string;
  home_no: string;
  alt_home_no: string;
  father_name: string;
  home_address: string;
  home_pin: string;
  home_dist: string;
  home_state: string;
  lost_time: string;
  lost_date: string;
}

export const Lost_Entry = () => {
  const ref1 = React.useRef<HTMLHeadingElement>(null);

  // 2. State object
  const [userphoto, setUserphoto] = useState<File>();
  const [data, setData] = useState<Test>({
    name: "",
    age: "",
    description: "",
    home_ps: "",
    home_no: "",
    alt_home_no: "",
    father_name: "",
    home_address: "",
    home_pin: "",
    home_dist: "",
    home_state: "",
    lost_time: "",
    lost_date: "",
  });

  // 3. Handle input changes
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUserphoto(e.target.files?.[0]);
  };

  // 4. Handle submit
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("age", data.age);
    formData.append("description", data.description);
    formData.append("home_ps", data.home_ps);
    formData.append("home_no", data.home_no);
    formData.append("alt_home_no", data.alt_home_no);
    formData.append("father_name", data.father_name);
    formData.append("home_address", data.home_address);
    formData.append("home_pin", data.home_pin);
    formData.append("home_dist", data.home_dist);
    formData.append("home_state", data.home_state);
    formData.append("lost_time", data.lost_time);
    formData.append("lost_date", data.lost_date);

    if (userphoto) {
      formData.append("photo", userphoto);
    }

    axios
      .post("http://localhost:8000/lost/entry_missing", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .then((res) => {
        if (ref1.current) {
          ref1.current.innerHTML = res.data.msg;
        }
      })
      .catch((err) => {
        console.log(err);
        console.log(err.message);
      });
  };

  return (
    <div className="container mt-5">
      {/* Main Heading */}
      <h1 className="text-center mb-5 text-danger fw-bold">
        Missing Person Registration Form
      </h1>

      <form onSubmit={handleSubmit} className="row g-4">
        {/* Missing Person Section */}
        <div className="col-12">
          <div className="card shadow border-0">
            <div className="card-header bg-primary text-white fw-bold fs-4">
              Missing Person Details
            </div>
            <div className="card-body row g-3">
              <div className="col-md-6">
                <label className="form-label">Name *</label>
                <input
                  type="text"
                  className="form-control"
                  name="name"
                  onChange={handleChange}
                  required
                  placeholder="Enter name"
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Age *</label>
                <input
                  type="text"
                  className="form-control"
                  name="age"
                  onChange={handleChange}
                  placeholder="Enter age"
                />
              </div>

              <div className="col-12">
                <label className="form-label">Description</label>
                <textarea
                  className="form-control"
                  name="description"
                  rows={3}
                  onChange={handleChange}
                  placeholder="Enter description"
                />
              </div>

              <div className="col-12">
                <label className="form-label">Photo</label>
                <input
                  type="file"
                  className="form-control"
                  name="photo"
                  onChange={handleFile}
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Police Station</label>
                <input
                  type="text"
                  className="form-control"
                  name="home_ps"
                  onChange={handleChange}
                  placeholder="Enter home PS"
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Father's Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="father_name"
                  onChange={handleChange}
                  placeholder="Enter father name"
                />
              </div>

              <div className="col-12">
                <label className="form-label">Home Address</label>
                <input
                  type="text"
                  className="form-control"
                  name="home_address"
                  onChange={handleChange}
                  placeholder="Enter home address"
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Home PIN</label>
                <input
                  type="text"
                  className="form-control"
                  name="home_pin"
                  onChange={handleChange}
                  placeholder="Enter home PIN"
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Home District</label>
                <input
                  type="text"
                  className="form-control"
                  name="home_dist"
                  onChange={handleChange}
                  placeholder="Enter home district"
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Home State</label>
                <input
                  type="text"
                  className="form-control"
                  name="home_state"
                  onChange={handleChange}
                  placeholder="Enter home state"
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Lost Time</label>
                <input
                  type="time"
                  className="form-control"
                  name="lost_time"
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Lost Date</label>
                <input
                  type="date"
                  className="form-control"
                  name="lost_date"
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Guardian Contact Section */}
        <div className="col-12">
          <div className="card shadow border-0">
            <div className="card-header bg-warning text-dark fw-bold fs-4">
              Guardian Contact Details
            </div>
            <div className="card-body row g-3">
              <div className="col-md-6">
                <label className="form-label">Guardian Phone No</label>
                <input
                  type="text"
                  className="form-control"
                  name="home_no"
                  onChange={handleChange}
                  placeholder="Enter phone number"
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Alternate Phone No</label>
                <input
                  type="text"
                  className="form-control"
                  name="alt_home_no"
                  onChange={handleChange}
                  placeholder="Enter alternate phone number"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="col-12">
          <button
            type="submit"
            className="btn btn-success btn-lg w-100 shadow-sm"
          >
            Submit
          </button>
        </div>
      </form>

      {/* Message */}
      <div className="mt-4 text-center">
        <h4 ref={ref1} className="text-success"></h4>
      </div>
    </div>
  );
};
