export default () => ({
  JWT_SECRET: process.env.JWT_SECRET || "supersecretkey",
  JWT_EXPIRES_IN: "1h",
  REFRESH_EXPIRES_IN: "7d",
});
