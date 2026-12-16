// Em JavaScript puro de propósito: a Hostinger embrulha este arquivo para aplicar a saída
// "standalone", e o build dela usa o SWC em wasm, que não resolve o import de um config em TypeScript.
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
