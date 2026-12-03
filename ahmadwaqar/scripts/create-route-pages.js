const fs = require("node:fs");
const path = require("node:path");

// GitHub Pages needs an HTML entry point for direct visits to these routes.
const buildDirectory = path.join(__dirname, "..", "build");
for (const route of ["publications", "projects", "education", "experience", "certifications"]) {
  const routeDirectory = path.join(buildDirectory, route);
  fs.mkdirSync(routeDirectory, { recursive: true });
  fs.copyFileSync(path.join(buildDirectory, "index.html"), path.join(routeDirectory, "index.html"));
}
