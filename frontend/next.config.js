/** @type {import('next').NextConfig} */

const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },

  env: {
    NEXT_PUBLIC_API_URL: "http://backend:5000/api/v1",
  },

  // ⚠️ BẮT BUỘC khi dùng Docker Desktop để tránh ENOMEM
  webpack: (config) => {
    config.watchOptions = {
      poll: 1000, // hạn chế scan liên tục
      aggregateTimeout: 300,
      ignored: [
        "**/node_modules/**",
        "**/.next/**",
        "**/.git/**",
        "**/mysql_data/**",
      ],
    };

    return config;
  },
};

module.exports = nextConfig;
