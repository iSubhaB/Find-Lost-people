const express = require("express");
const upload = require("../Configaration/upload"); 
const listing_controller = require("../Controller/listing_controller");
const found_controller= require("../Controller/found_controller")

const route = express.Router();


route.get("/", (req, res) => {
  res.send("Home Route Page running successfully");
});


route.post("/entry_missing",upload.single("photo"), listing_controller.missing_Entry);
route.post("/entry_found",upload.single("photo"), found_controller.found_Entry);


module.exports = route;



