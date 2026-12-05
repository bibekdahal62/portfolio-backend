import Profile from "../models/Profile.js";
import ApiError from "../utils/ApiError.js";
import { uploadFiles, deleteFile } from "../utils/fileUploader.js";

const createProfile = async (data, profileImage, resume) => {
  const existingProfile = await Profile.find();

  if (existingProfile.length > 0) {
    throw new ApiError(
      403,
      "Profile already exists and is not allowed to create another..",
    );
  }

  const profile = new Profile({
    name: data.name,
    headline: data.headline,
    bio: data.bio,
    about: data.about,
    email: data.email,
    address: data.address || {},
    socialLinks: data.socialLinks || {},
    skills: data.skills || [],
    seo: data.seo || {},
    resume: { url: "", publicId: "" },
  });

  // Upload profile image
  if (profileImage) {
    const uploadedImage = await uploadFiles([profileImage], "profile");

    profile.profileImage = {
      url: uploadedImage[0].secure_url,
      publicId: uploadedImage[0].public_id,
    };
  }

  // Upload resume (PDF or other document)
  if (resume) {
    const uploadedResume = await uploadFiles([resume], "resume");

    profile.resume = {
      url: uploadedResume[0].secure_url,
      publicId: uploadedResume[0].public_id,
    };
  }

  await profile.save();

  return {
    message: "Profile created successfully..",
    data: profile,
  };
};

// Update an existing profile (excludes profileImage field)
const updateProfile = async (id, data, resume) => {
  const profile = await Profile.findById(id);

  if (!profile) {
    throw new ApiError(404, "Profile not found..");
  }

  // Allowed fields for updating (profileImage and resume are excluded —
  // profileImage is not updatable here, resume is handled via file upload)
  const allowedFields = [
    "name",
    "headline",
    "bio",
    "about",
    "email",
    "address",
    "socialLinks",
    "skills",
    "seo",
  ];

  // Update only the fields provided by the client
  for (const [key, value] of Object.entries(data)) {
    if (allowedFields.includes(key)) {
      profile[key] = value;
    }
  }

  // Handle resume file upload
  if (resume) {
    // Delete the old resume from Cloudinary if it exists
    if (profile.resume?.publicId) {
      await deleteFile(profile.resume.publicId);
    }

    const uploadedResume = await uploadFiles([resume], "resume");

    profile.resume = {
      url: uploadedResume[0].secure_url,
      publicId: uploadedResume[0].public_id,
    };
  }

  await profile.save();

  return {
    message: "Profile updated successfully..",
    data: profile,
  };
};

// Update only the profile image (excludes all other fields)
const updateProfileImage = async (id, file) => {
  const profile = await Profile.findById(id);

  if (!profile) {
    throw new ApiError(404, "Profile not found..");
  }

  if (file) {
    // Delete the old profile image from Cloudinary if it exists
    // if (profile.profileImage?.publicId) {
    //   await deleteFile(profile.profileImage.publicId);
    // }

    const uploadedFile = await uploadFiles([file], "profile");

    profile.profileImage = {
      url: uploadedFile[0].secure_url,
      publicId: uploadedFile[0].public_id,
    };
  }

  await profile.save();

  return {
    message: "Profile image updated successfully..",
    data: profile,
  };
};

// Get the single profile (only one profile exists in the collection)
const getProfile = async () => {
  const profile = await Profile.findOne().select("-__v");

  if (!profile) {
    throw new ApiError(404, "Profile not found..");
  }

  return {
    message: "Profile fetched successfully..",
    data: profile,
  };
};

// Delete the single profile (only one profile exists in the collection)
const deleteProfile = async () => {
  const profile = await Profile.findOne();

  if (!profile) {
    throw new ApiError(404, "Profile not found..");
  }

  // Delete profile image from Cloudinary if it exists
  if (profile.profileImage?.publicId) {
    await deleteFile(profile.profileImage.publicId);
  }

  // Delete resume from Cloudinary if it exists
  if (profile.resume?.publicId) {
    await deleteFile(profile.resume.publicId);
  }

  // Delete the profile document from the database
  await Profile.deleteOne({ _id: profile._id });

  return {
    message: "Profile deleted successfully..",
  };
};

export default {
  createProfile,
  updateProfile,
  updateProfileImage,
  getProfile,
  deleteProfile,
};
