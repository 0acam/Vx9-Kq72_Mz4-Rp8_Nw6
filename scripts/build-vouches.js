const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const root = path.resolve(__dirname, "..");
const imageDir = path.join(root, "vouches", "images");
const output = path.join(root, "vouches", "images.js");
const extensions = new Set([".png", ".jpg", ".jpeg", ".webp", ".gif", ".avif"]);

function addedDate(file) {
  try {
    const lines = execFileSync(
      "git",
      ["log", "--diff-filter=A", "--format=%aI", "--", "vouches/images/" + file],
      { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }
    )
      .trim()
      .split("\n")
      .filter(Boolean);
    if (lines.length) return lines[lines.length - 1];
  } catch (error) {
    return fs.statSync(path.join(imageDir, file)).mtime.toISOString();
  }
  return fs.statSync(path.join(imageDir, file)).mtime.toISOString();
}

const files = fs.existsSync(imageDir)
  ? fs.readdirSync(imageDir).filter(function (name) {
      return extensions.has(path.extname(name).toLowerCase());
    })
  : [];

const list = files
  .map(function (file) {
    return { file: file, added: addedDate(file) };
  })
  .sort(function (a, b) {
    if (a.added === b.added) return a.file.localeCompare(b.file);
    return a.added < b.added ? 1 : -1;
  });

fs.writeFileSync(output, "window.VOUCH_IMAGES = " + JSON.stringify(list, null, 2) + ";\n");
console.log("vouches/images.js written with " + list.length + " image(s)");
