import mongoose from "mongoose";

const profileSchema = new mongoose.Schema(
  {
    // Basic information
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      maxlength: [100, "Name cannot exceed 100 characters"],
    },

    headline: {
      type: String,
      required: [true, "Professional headline is required"],
      trim: true,
      maxlength: [150, "Headline cannot exceed 150 characters"],
    },

    bio: {
      type: String,
      required: [true, "Bio is required"],
      trim: true,
      maxlength: [500, "Bio cannot exceed 500 characters"],
    },

    about: {
      type: String,
      required: [true, "About section is required"],
      trim: true,
      maxlength: [3000, "About section cannot exceed 3000 characters"],
    },

    // Profile image
    profileImage: {
      url: {
        type: String,
        default: "",
      },
      publicId: {
        type: String,
        default: "",
      },
    },

    // Resume / CV
    resume: {
      url: {
        type: String,
        default: "",
      },
      publicId: {
        type: String,
        default: "",
      },
    },

    // Contact information
    email: {
      type: String,
      required: [true, "Email is required"],
      lowercase: true,
      trim: true,
    },

    address: {
      country: {
        type: String,
        trim: true,
        default: "Nepal",
      },
      province: {
        type: String,
        trim: true,
        required: true,
      },
      district: {
        type: String,
        trim: true,
        required: true,
      },
      city: {
        type: String,
        trim: true,
        required: true,
      },
    },

    // Social media links
    socialLinks: {
      github: {
        type: String,
        trim: true,
        required: true,
      },
      linkedin: {
        type: String,
        trim: true,
        required: true,
      },
      instagram: {
        type: String,
        trim: true,
        default: "",
      },
      facebook: {
        type: String,
        trim: true,
        default: "",
      },
      twitter: {
        type: String,
        trim: true,
        default: "",
      },
    },

    // Technical skills
    skills: [
      {
        name: {
          type: String,
          required: true,
          trim: true,
        },
        category: {
          type: String,
          required: true,
          trim: true,
        },
      },
    ],

    // SEO information
    seo: {
      title: {
        type: String,
        trim: true,
        maxlength: [70, "SEO title cannot exceed 70 characters"],
        default: "",
      },
      description: {
        type: String,
        trim: true,
        maxlength: [160, "SEO description cannot exceed 160 characters"],
        default: "",
      },
    },
  },
  {
    timestamps: true,
  },
);

const Profile = mongoose.model("Profile", profileSchema);

export default Profile;
