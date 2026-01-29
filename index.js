import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const server = http.createServer((req, res) => {
	const parsedUrl = new URL(req.url, `http://${req.headers.host}`);
	let pathname = parsedUrl.pathname;
	const method = req.method;

	const dirname = import.meta.dirname;

	if (method === "GET") {
		if (pathname === "/") {
			pathname = "/index.html";
		}

		const filePath = path.join(dirname, "pages", pathname);
		const path404 = "./404.html";

		fs.readFile(filePath, (err, data) => {
			if (err) {
				const notFoundPath = path.join(dirname, "pages", "404.html");

				fs.readFile(notFoundPath, (err404, data404) => {
					res.writeHead(404, { "Content-Type": "text/html" });
					res.end(data404);
				});

				return;
			}

			let contentType = "text/html";
			if (pathname.endsWith(".css")) {
				contentType = "text/css";
			}

			res.writeHead(200, { "Content-Type": contentType });
			res.end(data);
		});
	}
});

server.listen(8080, () => {
	console.log("Server running at http://localhost:8080");
});
