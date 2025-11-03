/**
 * Converts a Google Drive file view URL to a direct image URL
 * that can be used in an <img> src attribute.
 * @param url The Google Drive file view URL
 * @returns A direct image URL or the original URL if no ID is found.
 */
export const getDriveImageUrl = (url: string): string => {
    // This regex is more robust and captures the ID from various GDrive URL formats
    const match = url.match(/\/d\/([a-zA-Z0-9_-]+)/);
    if (match && match[1]) {
      // Use the more reliable thumbnail endpoint for direct embedding.
      // 'sz=w512' requests an image with a width of 512px for good quality.
      return `https://drive.google.com/thumbnail?id=${match[1]}&sz=w512`;
    }
    // Return the original url if it fails to parse
    return url; 
};