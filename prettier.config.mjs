/** @type {import("prettier").Config} */
export default {
  // Prettier 3 does not auto-load plugins; without this, .astro files
  // fail with "No parser could be inferred".
  plugins: ["prettier-plugin-astro"],
  overrides: [
    {
      files: "*.astro",
      options: {
        parser: "astro",
      },
    },
  ],
};
