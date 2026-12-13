import Foundation
import WebKit

/// Serves all bundled Bio12 assets 100% offline via the custom `bio12://app/...` scheme.
/// Provides a stable origin for persistent localStorage and exact MIME types for Noto Sans Arabic `.woff2` fonts.
final class OfflineSchemeHandler: NSObject, WKURLSchemeHandler {
    static let scheme = "bio12"
    static let host = "app"
    static let entryURL = URL(string: "\(scheme)://\(host)/index.html")!

    private let wwwRoot: URL? = Bundle.main.resourceURL?.appendingPathComponent("www", isDirectory: true).standardizedFileURL

    func webView(_ webView: WKWebView, start urlSchemeTask: WKURLSchemeTask) {
        guard let requestURL = urlSchemeTask.request.url,
              let root = wwwRoot else {
            sendError(urlSchemeTask, statusCode: 404)
            return
        }

        var relativePath = requestURL.path
        while relativePath.hasPrefix("/") {
            relativePath.removeFirst()
        }
        if relativePath.isEmpty {
            relativePath = "index.html"
        }

        let targetURL = root.appendingPathComponent(relativePath).standardizedFileURL

        // Prevent any path traversal outside bundled www/
        guard targetURL.path.hasPrefix(root.path),
              FileManager.default.fileExists(atPath: targetURL.path),
              let data = try? Data(contentsOf: targetURL) else {
            sendError(urlSchemeTask, statusCode: 404)
            return
        }

        let mime = mimeType(for: targetURL.pathExtension.lowercased())
        let headers: [String: String] = [
            "Content-Type": mime,
            "Content-Length": "\(data.count)",
            "Cache-Control": "no-cache"
        ]

        if let response = HTTPURLResponse(
            url: requestURL,
            statusCode: 200,
            httpVersion: "HTTP/1.1",
            headerFields: headers
        ) {
            urlSchemeTask.didReceive(response)
            urlSchemeTask.didReceive(data)
            urlSchemeTask.didFinish()
        } else {
            sendError(urlSchemeTask, statusCode: 500)
        }
    }

    func webView(_ webView: WKWebView, stop urlSchemeTask: WKURLSchemeTask) {
        // Synchronous local bundle reads finish immediately; nothing to cancel.
    }

    private func sendError(_ task: WKURLSchemeTask, statusCode: Int) {
        guard let url = task.request.url else {
            task.didFailWithError(NSError(domain: "Bio12Offline", code: statusCode))
            return
        }
        let body = Data("Offline asset not found".utf8)
        if let response = HTTPURLResponse(
            url: url,
            statusCode: statusCode,
            httpVersion: "HTTP/1.1",
            headerFields: ["Content-Type": "text/plain; charset=utf-8", "Content-Length": "\(body.count)"]
        ) {
            task.didReceive(response)
            task.didReceive(body)
            task.didFinish()
        } else {
            task.didFailWithError(NSError(domain: "Bio12Offline", code: statusCode))
        }
    }

    private func mimeType(for ext: String) -> String {
        switch ext {
        case "html", "htm": return "text/html; charset=utf-8"
        case "css": return "text/css; charset=utf-8"
        case "js": return "application/javascript; charset=utf-8"
        case "json", "webmanifest": return "application/json; charset=utf-8"
        case "woff2": return "font/woff2"
        case "woff": return "font/woff"
        case "ttf": return "font/ttf"
        case "svg": return "image/svg+xml"
        case "png": return "image/png"
        case "jpg", "jpeg": return "image/jpeg"
        case "ico": return "image/x-icon"
        case "txt", "md": return "text/plain; charset=utf-8"
        default: return "application/octet-stream"
        }
    }
}
