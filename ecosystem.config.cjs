module.exports = {
  apps: [
    {
      name: "product-comparison-blocks",
      cwd: __dirname,
      script: "npm",
      args: "run start",
      env: {
        NODE_ENV: "production",
        PORT: 3000,
      },
    },
  ],
};
