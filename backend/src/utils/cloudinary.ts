import { v2 as cloudinary } from "cloudinary";
import fs from "fs";
import path from "path";
import { env } from "../config/env";

cloudinary.config({
  cloud_name: env.CLOUDINARY_CLOUD_NAME || process.env.CLOUDINARY_CLOUD_NAME,
  api_key: env.CLOUDINARY_API_KEY || process.env.CLOUDINARY_API_KEY,
  api_secret: env.CLOUDINARY_API_SECRET || process.env.CLOUDINARY_API_SECRET,
});

export interface CloudinaryUploadResponse {
  url: string;
  publicId?: string;
  [key: string]: any;
}

const uploadOnCloudinary = async (
  localFilePath: string | null | undefined
): Promise<CloudinaryUploadResponse | null> => {
  try {
    if (!localFilePath) return null;

    // Check if cloud credentials exist
    const hasCloudinary =
      Boolean(env.CLOUDINARY_CLOUD_NAME || process.env.CLOUDINARY_CLOUD_NAME) &&
      Boolean(env.CLOUDINARY_API_KEY || process.env.CLOUDINARY_API_KEY) &&
      Boolean(env.CLOUDINARY_API_SECRET || process.env.CLOUDINARY_API_SECRET);

    if (!hasCloudinary) {
      // Local development fallback: keep the file accessible locally in public/temp
      const filename = path.basename(localFilePath);
      return {
        url: `/temp/${filename}`,
        publicId: filename,
      };
    }

    // Upload the file on Cloudinary
    const response = await cloudinary.uploader.upload(localFilePath, {
      resource_type: "auto",
    });

    // File uploaded successfully, remove locally saved temporary file
    if (fs.existsSync(localFilePath)) {
      fs.unlinkSync(localFilePath);
    }

    return {
      ...response,
      url: response.secure_url || response.url,
      publicId: response.public_id,
    };
  } catch (error) {
    // Remove the locally saved temporary file on upload failure
    if (localFilePath && fs.existsSync(localFilePath)) {
      try {
        fs.unlinkSync(localFilePath);
      } catch {}
    }
    return null;
  }
};

export { uploadOnCloudinary };
export default uploadOnCloudinary;
