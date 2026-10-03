import { createReadStream, statSync } from "node:fs";
import { createServer } from "node:http";
import path from "node:path";

const outputDirectory = path.resolve(process.cwd(), "out");
const port = Number(process.env.PORT ?? 3000);
const contentTypes = new Map([
  [".css", "text/css; charset=utf-8"],
  [".html", "text/html; charset=utf-8"],
  [".ico", "image/x-icon"],
  [".js", "text/javascript; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".map", "application/json; charset=utf-8"],
  [".png", "image/png"],
  [".svg", "image/svg+xml"],
  [".txt", "text/plain; charset=utf-8"],
  [".webmanifest", "application/manifest+json"],
  [".woff2", "font/woff2"],
  [".xml", "application/xml; charset=utf-8"],
]);

function resolvePage(pathname) {
  const decodedPath = decodeURIComponent(pathname);
  const candidate = path.resolve(outputDirectory, `.${decodedPath}`);
  if (candidate !== outputDirectory && !candidate.startsWith(`${outputDirectory}${path.sep}`)) return null;

  try {
    const stat = statSync(candidate);
    if (stat.isDirectory()) return path.join(candidate, "index.html");
    if (stat.isFile()) return candidate;
  } catch {
    const directoryIndex = path.join(candidate, "index.html");
    try {
      if (statSync(directoryIndex).isFile()) return directoryIndex;
    } catch {
      return null;
    }
  }

  return null;
}

const server = createServer((request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" }).end();
    return;
  }

  let filePath;
  try {
    filePath = resolvePage(new URL(request.url ?? "/", "http://localhost").pathname);
  } catch (error) {
    console.error("Invalid static file request.", error);
    response.writeHead(400).end("Bad request");
    return;
  }

  if (!filePath) {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }).end("Not found");
    return;
  }

  const extension = path.extname(filePath);
  response.writeHead(200, {
    "Content-Type": contentTypes.get(extension) ?? "application/octet-stream",
    "X-Content-Type-Options": "nosniff",
  });
  if (request.method === "HEAD") {
    response.end();
    return;
  }

  const stream = createReadStream(filePath);
  stream.on("error", (error) => {
    console.error(`Unable to read exported file: ${filePath}`, error);
    if (!response.headersSent) response.writeHead(500);
    response.end("Unable to read file");
  });
  stream.pipe(response);
});

server.on("error", (error) => {
  console.error("Unable to start the static preview server.", error);
  process.exitCode = 1;
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Serving the static export at http://127.0.0.1:${port}`);
});
