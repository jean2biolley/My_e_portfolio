/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/whatsapp",
        destination: "/le-pli",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
