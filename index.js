import http from "node:http";

const server = http.createServer((req, res) => {
	const parsedUrl = new URL(req.url, `http://${req.headers.host}`);
	const pathname = parsedUrl.pathname;
	const method = req.method;

	if (method === "GET") {
		if (pathname === "/") {
			res.writeHead(200, { "Content-Type": "text/plain" });
			res.end("Welcome to the Home page!");
			return;
		}

		if (pathname === "/about") {
			res.writeHead(200, { "Content-Type": "text/plain" });
			res.end("This is the About page.");
			return;
		}

		if (pathname === "/contact-me") {
			res.writeHead(200, { "Content-Type": "text/plain" });
			res.end("This is the Contact page.");
			return;
		}
	}

	// 404 for everything else
	res.writeHead(404, { "Content-Type": "text/plain" });
	res.end("404 - Page not found");
});

server.listen(8080, () => {
	console.log("Server running at http://localhost:8080");
});
