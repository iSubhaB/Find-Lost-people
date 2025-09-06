const mongoose= require("../Database/dbConnect")

const schema = new mongoose.Schema(
  {
    // common keyword
    name: { type: String, required: true },
    age: { type: String },
    description: { type: String },
    photo: { type: String },

    // for missing listing
    home_ps: { type: String },
    home_no: { type: String },
    alt_home_no: { type: String },
    father_name: { type: String },
    home_address: { type: String },
    home_pin: { type: String },
    home_dist: { type: String },
    home_state: { type: String },
    lost_time:{ type: String },
    lost_date:{ type: String },

  },
  { timestamps: true } 
);


const model= mongoose.model("listing_person",schema)

module.exports=model;