const nextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/webp"],
    minimumCacheTTL: 2592000,
    remotePatterns: [
      { protocol: "https", hostname: "raw.githubusercontent.com" },
      { protocol: "https", hostname: "blog.monex.com.mx" },
      { protocol: "https", hostname: "etimg.etb2bimg.com" },
      { protocol: "https", hostname: "daiichisankyo-ba.co.jp" },
      { protocol: "https", hostname: "www.andysowards.com" },
      { protocol: "https", hostname: "michiganross.umich.edu" },
      { protocol: "https", hostname: "assets.weforum.org" }
    ]
  }
};
export default nextConfig;
