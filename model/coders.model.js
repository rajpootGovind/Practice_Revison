const mongoose = require("mongoose");
const validator = require("validator");

const codersSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: [true, "Email is already taken."],
      validate(value) {
        if (!validator.isEmail(value)) {
          throw new error("Invalid email");
        }
      },
    },

    techStack: {
      type: String,
    },

    jobType: {
      type: String,
      required: true,
      enum: ["Freelance", "Self Employed", "Employee"],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Coder", codersSchema);
