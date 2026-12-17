const wellnessData = require("../data/wellnessData");

const getWellnessGuide = (req, res) => {
    res.status(200).json(wellnessData);
};

module.exports = { getWellnessGuide };