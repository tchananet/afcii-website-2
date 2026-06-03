import createNextIntlPlugin from 'next-intl/plugin';

// const withNextIntl = createNextIntlPlugin();

const withNextIntl = createNextIntlPlugin(
  './lib/i18n.ts'
);
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
      },
      {
        protocol: 'https',
        hostname: 'placehold.co',
      },
      {
      protocol: 'https',
      hostname: 'fastly.picsum.photos',
    },
    ],
  },
};

export default withNextIntl(nextConfig);