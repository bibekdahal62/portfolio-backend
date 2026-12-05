import { v2 as cloudinary } from "cloudinary";

const uploadFiles = async (files, folder) => {
  const uploadedFiles = [];
  for (const file of files) {
    const result = await new Promise((resolve, reject) => {
      // upload file to cloudinary
      cloudinary.uploader
        .upload_stream(
          {
            folder: `personal-portfolio/${folder}`,
            allowed_formats: ["png", "jpg", "jpeg", "mp4", "webp", "pdf"],
          },
          (error, data) => {
            if (error) return reject(error);

            return resolve(data);
          },
        )
        .end(file.buffer);
    });
    uploadedFiles.push(result);
  }

  return uploadedFiles;
};

const deleteFile = async (publicId) => {
  const result = await new Promise((resolve, reject) => {
    cloudinary.uploader.destroy(publicId, (error, data) => {
      if (error) return reject(error);
      return resolve(data);
    });
  });
  return result;
};

export { uploadFiles, deleteFile };
