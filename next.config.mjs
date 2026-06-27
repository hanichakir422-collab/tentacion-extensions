/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Allow local SVG placeholders until real photos arrive
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    // No remote patterns needed — all images are now local
    remotePatterns: [],
  },
};

export default nextConfig;
