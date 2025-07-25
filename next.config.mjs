import { createRequire } from 'module';

const require = createRequire(import.meta.url);
/** @type {import('next').NextConfig} */
const nextConfig = {
     images: {
          remotePatterns: [
            {
              protocol: 'https',
              hostname: 'storage.googleapis.com',
            },
          ],
     },
};

export default nextConfig;
