import mongoose from "mongoose";

const educationSchema = new mongoose.Schema(
  {
    degree: {
      type: String,
      required: [true, "Degree is required"],
      trim: true,
      maxlength: [150, "Degree cannot exceed 150 characters"],
    },

    institution: {
      type: String,
      required: [true, "Institution name is required"],
      trim: true,
      maxlength: [150, "Institution name cannot exceed 150 characters"],
    },

    fieldOfStudy: {
      type: String,
      trim: true,
      default: "",
      maxlength: [100, "Field of study cannot exceed 100 characters"],
    },

    startYear: {
      type: Number,
      required: [true, "Start year is required"],
      min: [1900, "Invalid start year"],
    },

    endYear: {
      type: Number,
      default: null,
      validate: {
        validator: function (value) {
          return value === null || value >= this.startYear;
        },
        message: "End year must be greater than or equal to start year",
      },
    },

    description: {
      type: String,
      trim: true,
      default: "",
      maxlength: [1000, "Description cannot exceed 1000 characters"],
    },

    isCurrentlyStudying: {
      type: Boolean,
      default: false,
    },

    displayOrder: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  },
);

const Education = mongoose.model("Education", educationSchema);

export default Education;
