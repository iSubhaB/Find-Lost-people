const model = require("../Model_Schema/listing_model")

const listing_controller = {
    missing_Entry: async (req, res) => {
        try {
            const { 
                name, 
                age, 
                description, 
                home_ps, 
                home_no, 
                alt_home_no, 
                father_name, 
                home_address, 
                home_pin,
                home_dist, 
                home_state, 
                lost_time, 
                lost_date 
            } = req.body;

            const url = req.protocol + '://' + req.get('host') + "/Document/" + req.file.filename;

            // 🔎 Check if already exists
            const existingPerson = await model.findOne({ 
                name: name, 
                father_name: father_name, 
                home_address: home_address,
                lost_date: lost_date 
            });

            if (existingPerson) {
                return res.status(400).json({ msg: "This person is already listed as missing" });
            }

            const user = new model({
                name: name,
                age: age,
                description: description,
                photo: url,
                home_ps: home_ps,
                home_no: home_no,
                alt_home_no: alt_home_no,
                father_name: father_name,
                home_address: home_address,
                home_pin:home_pin,
                home_dist: home_dist,
                home_state: home_state,
                lost_time: lost_time,
                lost_date: lost_date
            });

            const result = await user.save();
            res.json({ msg: "Missing person listing Successfully" });

        } catch (error) {
            console.log(error);
            res.status(500).json({ msg: "Server Error", error: error.message });
        }
    }
}

module.exports = listing_controller;
