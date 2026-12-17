const mongoose = require("mongoose");

const yogaSchema = new mongoose.Schema(
    {
        poseName: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            required: true
        },

               category: {
            type: String,
            enum: [
                "Warm Up",
                "Standing",
                "Balancing",
                "Backbend",
                "Seated Forward Bend",
                "Twist",
                "Inversion",
                "Seated Meditative",
                "Restorative",
                "Mind Relaxation"
            ],
            required: true
        },

        benefits: {
            type: [String],
            default: []
        },

                goals: {
            type: [String],
            enum: ["flexibility", "relaxation", "balance", "generalFitness"],
            default: []
        },

        imageUrl: {
            type: String,
            default: ""
        },

        difficulty: {
            type: String,
            enum: ["Beginner", "Intermediate", "Advanced"],
            default: "Beginner"
        },

        duration: {
            type: Number,
            default: 30
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Yoga", yogaSchema);