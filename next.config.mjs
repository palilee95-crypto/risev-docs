import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: '/docs/guides/free-vs-pro-benefits',
        destination: '/docs/guides/plans-and-pricing',
        permanent: true,
      },
      {
        source: '/en/docs/guides/free-vs-pro-benefits',
        destination: '/docs/guides/plans-and-pricing',
        permanent: true,
      },
      {
        source: '/ms/docs/guides/free-vs-pro-benefits',
        destination: '/ms/docs/guides/plans-and-pricing',
        permanent: true,
      },
      {
        source: '/pdfs/free-vs-pro-benefits-en.pdf',
        destination: '/pdfs/plans-and-pricing-en.pdf',
        permanent: true,
      },
      {
        source: '/pdfs/free-vs-pro-benefits-ms.pdf',
        destination: '/pdfs/plans-and-pricing-ms.pdf',
        permanent: true,
      },
    ];
  },
};

export default withMDX(config);
