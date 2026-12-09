// next/image and plain <img> don't add basePath on static export, so prefix public files ourselves.
export const asset = (path: string) => (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + path;
