import { fileToDataUrl } from "./story";

const CLOUD_NAME = "o7ldnt8a";
const UPLOAD_PRESET = "rakhi";

/**
 * Uploads a media file (image, video, or audio) to Cloudinary via secure REST API endpoint.
 * Uses Cloud Name `o7ldnt8a` and Preset `rakhi`.
 * API Secret is NOT exposed on the client bundle.
 * Returns the secure Cloudinary HTTPS URL.
 * Falls back to local data URL if network/preset error occurs.
 */
export async function uploadToCloudinary(file: File): Promise<string> {
  if (!file) return "";

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", UPLOAD_PRESET);

  try {
    const resourceType = file.type.startsWith("video/")
      ? "video"
      : file.type.startsWith("audio/")
      ? "auto"
      : "image";

    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/${resourceType}/upload`,
      {
        method: "POST",
        body: formData,
      }
    );

    if (!res.ok) {
      // Fallback try auto resource type endpoint
      const fallbackRes = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/auto/upload`,
        {
          method: "POST",
          body: formData,
        }
      );
      if (!fallbackRes.ok) {
        console.warn(`[Cloudinary] Upload HTTP ${fallbackRes.status}, falling back to local URL`);
        return await fileToDataUrl(file);
      }
      const fallbackData = await fallbackRes.json();
      return fallbackData.secure_url || fallbackData.url || (await fileToDataUrl(file));
    }

    const data = await res.json();
    return data.secure_url || data.url || (await fileToDataUrl(file));
  } catch (err) {
    console.warn("[Cloudinary] Upload failed, falling back to local URL:", err);
    return await fileToDataUrl(file);
  }
}
