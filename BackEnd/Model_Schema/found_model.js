const mongoose = require("../Database/dbConnect");

const schema = new mongoose.Schema(
  {

    name: { type: String, required: true },
    age: { type: String }, 
    description: { type: String },
    photo: { type: String },
    finding_nearest_ps: { type: String },
    who_find_name: { type: String },
    who_find_no: { type: String },
    who_find_alt_no: { type: String },
    last_seen_location: { type: String },
    finding_pin:{ type: String },
    finding_dist: { type: String },
    finding_state: { type: String },
    finding_Time: { type: String },  
    finding_date: { type: Date },    
  },
  { timestamps: true }
);

const model = mongoose.model("found_person", schema);

module.exports = model;
