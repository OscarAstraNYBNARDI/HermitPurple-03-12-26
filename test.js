const fs = require("fs");
const html = fs.readFileSync("index.html", "utf8");
if (!html.includes("<title>CI/CD demo BROKEN</title>")) {
  console.error("FAIL: title not found");
  process.exit(1);
}
console.log("OK");
