// Builds the Acme store into dist/: the storefront page and the versioned
// prices API (/api/v1). GitHub Pages serves dist/ as it is.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

export function build(out = "dist") {
  const products = JSON.parse(readFileSync("src/products.json", "utf8"));
  mkdirSync(`${out}/api/v1`, { recursive: true });

  const rows = products
    .map((p) => `<li>${p.name} <strong>$${p.price}</strong></li>`)
    .join("\n      ");
  writeFileSync(
    `${out}/index.html`,
    `<!doctype html>
<html lang="en">
  <head><meta charset="utf-8"><title>Acme Store</title></head>
  <body>
    <h1>Acme Store</h1>
    <ul>
      ${rows}
    </ul>
  </body>
</html>
`,
  );
  const prices = JSON.stringify(products, null, 2);
  writeFileSync(`${out}/api/v1/prices.json`, prices);
  // Legacy path: the checkout and the Uptimy monitor still read /api/prices.json.
  writeFileSync(`${out}/api/prices.json`, prices);
  return products.length;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log(`Built ${build("dist/store")} products into dist/store/`);
}
