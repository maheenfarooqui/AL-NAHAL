import path from "node:path";
import ImageKit from "@imagekit/nodejs";
import dotenv from "dotenv";

dotenv.config();

const client = new ImageKit({
  privateKey: process.env.IMAGEKIT_KEY,
});

const ALLOWED_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif"];

// Keep the real extension (png stays png); fall back to .jpg for anything unexpected.
function getExtension(originalName = "") {
  const ext = path.extname(originalName).toLowerCase();
  return ALLOWED_EXTENSIONS.includes(ext) ? ext : ".jpg";
}

async function uploadFile(buffer, originalName) {
  try {
    const response = await client.files.upload({
      file: buffer.toString("base64"),
      fileName: `image${Date.now()}${getExtension(originalName)}`,
      folder: "products",
    });

    return response;
  } catch (error) {
    console.error("ImageKit upload error:", error);
    throw error;
  }
}

export default uploadFile;
