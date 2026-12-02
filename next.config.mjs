const nextConfig = {
  images: { unoptimized: false },
  async redirects() {
    return [{ source: "/business/canadian-boycott-of-u-s-goods-pressures-familiar-brands", destination: "/business/canadian-boycott-us-goods-pressures-familiar-brands", permanent: true }];
  },
};
export default nextConfig;
