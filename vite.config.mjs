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

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

// https://vitejs.dev/config/
export default defineConfig({
  // plugins: [react()],

  plugins: [react()],
  server: {
    host: true,
    port: 5173
  },
  // Added for dotenv
  
  define: {
    'process.env': process.env,
  },
});

