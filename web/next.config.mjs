export default {
  reactStrictMode: false, // the studio engine attaches DOM listeners once; strict-mode double effects would duplicate them
  eslint: { ignoreDuringBuilds: true },
};
