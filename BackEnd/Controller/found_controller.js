const model = require("../Model_Schema/found_model");

const found_controller = {
    found_Entry: async (req, res) => {
        try {
            const url = req.protocol + '://' + req.get('host') + "/Document/" + req.file.filename;

            const { 
                name,
                age,
                description,
                finding_nearest_ps,
                who_find_name,
                who_find_no,
                who_find_alt_no,
                last_seen_location,
                finding_pin,
                finding_dist,
                finding_state,
                finding_Time,
                finding_date 
            } = req.body;

            //  Check if already exists (prevent duplicate entry)
            const existingPerson = await model.findOne({
                name: name,
                age: age,
                last_seen_location: last_seen_location,
                finding_date: finding_date
            });

            if (existingPerson) {
                return res.status(400).json({ msg: "This person is already listed as found" });
            }

            const user = new model({
                name: name,
                age: age,
                description: description,
                photo: url,
                finding_nearest_ps: finding_nearest_ps,
                who_find_name: who_find_name,
                who_find_no: who_find_no,
                who_find_alt_no: who_find_alt_no,
                last_seen_location: last_seen_location,
                finding_pin:finding_pin,
                finding_dist: finding_dist,
                finding_state: finding_state,
                finding_Time: finding_Time,
                finding_date: finding_date
            });

            const result = await user.save();
            res.json({ msg: "User entry successfully", data: result });

        } catch (error) {
            console.log(error);
            res.status(500).json({ msg: "failed", error: error.message });
        }
    }
}

module.exports = found_controller;
