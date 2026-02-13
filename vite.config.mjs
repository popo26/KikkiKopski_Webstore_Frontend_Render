// import { defineConfig } from "vite";
// import react from "@vitejs/plugin-react";
// import dotenv from 'dotenv';

// // Load environment variables
// dotenv.config();

// // https://vitejs.dev/config/
// export default defineConfig({
//   // plugins: [react()],

//   plugins: [react()],
//   server: {
//     host: true,
//     strictPort: true,
//     port: process.env.PORT || 5173,
//   },
//   // Added for dotenv
  
//   define: {
//     'process.env': process.env,
//   },
// });



//// AWS

// import { defineConfig } from "vite";
// import react from "@vitejs/plugin-react";
// import dotenv from 'dotenv';

// // Load environment variables
// dotenv.config();

// // https://vitejs.dev/config/
// export default defineConfig({
//   // plugins: [react()],

//   plugins: [react()],
//   server: {
//     host: true,
//     port: 5173
//   },
//   // Added for dotenv
  
//   define: {
//     'process.env': process.env,
//   },
// });

//FOR RENDER
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // Ensures external accessibility (important for Render)
    port: process.env.PORT || 5173, // Use Render's provided PORT or fallback to 5173
  },
  define: {
    "process.env": process.env, // Expose environment variables
  },
  build: {
    outDir: "dist", // Ensure production build outputs to `dist`
    chunkSizeWarningLimit: 500, // Address warnings about large chunks
  },
});

