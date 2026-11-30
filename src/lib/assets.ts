import fs from "node:fs";
import path from "node:path";

const PUBLIC_DIR = path.resolve(process.cwd(), "public");
const PROFILE_IMAGES_DIR = path.join(PUBLIC_DIR, "images", "profile");

const PROFILE_PHOTO_CANDIDATES = [
  "/images/profile/profile.jpg",
  "/images/profile/profile.jpeg",
  "/images/profile/profile.png",
  "/images/profile/profile.webp",
];

const SUPPORTED_IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp"]);

/**
 * Safely checks whether a file under `public/` exists on disk.
 * Prevents path traversal outside `public/`.
 */
export function publicAssetExists(assetPath?: string | null): boolean {
  if (!assetPath || !assetPath.startsWith("/")) {
    return false;
  }

  const normalizedRelative = path
    .normalize(assetPath)
    .replace(/^(\.\.(\/|\\|$))+/, "")
    .replace(/^[/\\]+/, "");

  const fullPath = path.resolve(PUBLIC_DIR, normalizedRelative);
  if (!fullPath.startsWith(PUBLIC_DIR + path.sep)) {
    return false;
  }

  try {
    return fs.existsSync(fullPath) && fs.statSync(fullPath).isFile();
  } catch {
    return false;
  }
}

/**
 * Resolves the profile photograph:
 * 1. Preferred configured path (`profileData.photo.src`)
 * 2. Standard `profile.{jpg,jpeg,png,webp}` names
 * 3. Any valid image placed under `public/images/profile/`
 */
export function resolveProfilePhotoPath(preferredPath?: string): string | null {
  const candidates = preferredPath
    ? [preferredPath, ...PROFILE_PHOTO_CANDIDATES.filter((p) => p !== preferredPath)]
    : PROFILE_PHOTO_CANDIDATES;

  for (const candidate of candidates) {
    if (publicAssetExists(candidate)) {
      return candidate;
    }
  }

  try {
    if (fs.existsSync(PROFILE_IMAGES_DIR)) {
      const files = fs
        .readdirSync(PROFILE_IMAGES_DIR)
        .filter((file) =>
          SUPPORTED_IMAGE_EXTENSIONS.has(path.extname(file).toLowerCase())
        );
      if (files.length > 0) {
        return `/images/profile/${files[0]}`;
      }
    }
  } catch {
    return null;
  }

  return null;
}
