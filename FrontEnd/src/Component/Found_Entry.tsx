import axios from "axios";
import * as React from "react";
import { useState } from "react";

interface Test {
  name: string;
  age: string;
  description: string;
  finding_nearest_ps: string;
  last_seen_location: string;
  finding_pin: string;
  finding_dist: string;
  finding_state: string;
  finding_time: string;
  finding_date: string;
  who_find_name: string;
  who_find_no: string;
  who_find_alt_no: string;
}

export const Found_Entry = () => {
  const ref1 = React.useRef<HTMLHeadingElement>(null);

  const [userPhoto, setUserPhoto] = useState<File>();
  const [user, setUser] = useState<Test>({
    name: "",
    age: "",
    description: "",
    finding_nearest_ps: "",
    last_seen_location: "",
    finding_pin: "",
    finding_dist: "",
    finding_state: "",
    finding_time: "",
    finding_date: "",
    who_find_name: "",
    who_find_no: "",
    who_find_alt_no: "",
  });

  const onChange_handel = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const onChange_Photo_handel = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUserPhoto(e.target.files?.[0]);
  };

  const submit_Handel = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formdata = new FormData();
    formdata.append("name", user.name);
    formdata.append("age", user.age);
    formdata.append("description", user.description);
    formdata.append("finding_nearest_ps", user.finding_nearest_ps);
    formdata.append("last_seen_location", user.last_seen_location);
    formdata.append("finding_pin", user.finding_pin);
    formdata.append("finding_dist", user.finding_dist);
    formdata.append("finding_state", user.finding_state);
    formdata.append("finding_time", user.finding_time);
    formdata.append("finding_date", user.finding_date);
    formdata.append("who_find_name", user.who_find_name);
    formdata.append("who_find_no", user.who_find_no);
    formdata.append("who_find_alt_no", user.who_find_alt_no);

    if (userPhoto) {
      formdata.append("photo", userPhoto);
    }

    axios
      .post("http://localhost:8000/lost/entry_found", formdata, {})
      .then((res) => {
        if (ref1.current) ref1.current.innerHTML = res.data.msg;
      })
      .catch((err) => {
        console.log(err);
        if (ref1.current) ref1.current.innerHTML = err.message;
      });
  };

  return (
    <div className="container mt-5">
      {/* Main Heading */}
      <h1 className="text-center mb-5 text-primary fw-bold">
        Missing Person Reporting Form
      </h1>

      <form onSubmit={submit_Handel} className="row g-4">
        {/* Lost Person Section */}
        <div className="col-12">
          <div className="card shadow border-0">
            <div className="card-header bg-danger text-white fw-bold fs-4">
              Lost Person Details
            </div>
            <div className="card-body row g-3">
              <div className="col-md-6">
                <label className="form-label">Name</label>
                <input type="text" name="name" className="form-control" onChange={onChange_handel} />
              </div>

              <div className="col-md-6">
                <label className="form-label">Age</label>
                <input type="text" name="age" className="form-control" onChange={onChange_handel} />
              </div>

              <div className="col-12">
                <label className="form-label">Description</label>
                <textarea
                  name="description"
                  className="form-control"
                  rows={3}
                  onChange={(e) => setUser({ ...user, description: e.target.value })}
                />
              </div>

              <div className="col-12">
                <label className="form-label">Photo</label>
                <input type="file" name="photo" className="form-control" onChange={onChange_Photo_handel} />
              </div>

              <div className="col-md-6">
                <label className="form-label">Nearest Police Station</label>
                <input type="text" name="finding_nearest_ps" className="form-control" onChange={onChange_handel} />
              </div>

              <div className="col-md-6">
                <label className="form-label">Last Seen Location</label>
                <input type="text" name="last_seen_location" className="form-control" onChange={onChange_handel} />
              </div>

              <div className="col-md-4">
                <label className="form-label">Area Pin</label>
                <input type="text" name="finding_pin" className="form-control" onChange={onChange_handel} />
              </div>

              <div className="col-md-4">
                <label className="form-label">District</label>
                <input type="text" name="finding_dist" className="form-control" onChange={onChange_handel} />
              </div>

              <div className="col-md-4">
                <label className="form-label">State</label>
                <input type="text" name="finding_state" className="form-control" onChange={onChange_handel} />
              </div>

              <div className="col-md-6">
                <label className="form-label">Time Found</label>
                <input type="time" name="finding_time" className="form-control" onChange={onChange_handel} />
              </div>

              <div className="col-md-6">
                <label className="form-label">Date Found</label>
                <input type="date" name="finding_date" className="form-control" onChange={onChange_handel} />
              </div>
            </div>
          </div>
        </div>

        {/* Finder Section */}
        <div className="col-12">
          <div className="card shadow border-0">
            <div className="card-header bg-info text-white fw-bold fs-4">
              Finder Details (Who Found the Person)
            </div>
            <div className="card-body row g-3">
              <div className="col-md-6">
                <label className="form-label">Your Name</label>
                <input type="text" name="who_find_name" className="form-control" onChange={onChange_handel} />
              </div>

              <div className="col-md-6">
                <label className="form-label">Your Phone No</label>
                <input type="text" name="who_find_no" className="form-control" onChange={onChange_handel} />
              </div>

              <div className="col-md-6">
                <label className="form-label">Alternate Phone No</label>
                <input type="text" name="who_find_alt_no" className="form-control" onChange={onChange_handel} />
              </div>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="col-12">
          <button type="submit" className="btn btn-success btn-lg w-100 shadow-sm">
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
