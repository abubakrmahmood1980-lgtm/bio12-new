import SwiftUI
import UIKit
import WebKit

/// Universal iPhone & iPad offline WKWebView with native reminder, AirPrint, and theme bridges.
struct Bio12WebView: UIViewRepresentable {
    @Binding var isDarkTheme: Bool

    func makeCoordinator() -> Coordinator {
        Coordinator(parent: self)
    }

    func makeUIView(context: Context) -> WKWebView {
        let config = WKWebViewConfiguration()
        config.setURLSchemeHandler(OfflineSchemeHandler(), forURLScheme: OfflineSchemeHandler.scheme)
        config.allowsInlineMediaPlayback = true
        config.websiteDataStore = .default()

        let contentController = WKUserContentController()
        contentController.add(context.coordinator, name: "bio12Bridge")

        // Inject native iOS/iPadOS bridge BEFORE app.js runs
        let bridgeSource = """
        (function () {
          window.IOSBridge = {
            scheduleReminder: function (hour, minute) {
              try {
                window.webkit.messageHandlers.bio12Bridge.postMessage({
                  action: 'scheduleReminder',
                  hour: Number(hour) || 0,
                  minute: Number(minute) || 0
                });
              } catch (_) {}
            },
            cancelReminder: function () {
              try {
                window.webkit.messageHandlers.bio12Bridge.postMessage({ action: 'cancelReminder' });
              } catch (_) {}
            },
            printPage: function () {
              try {
                window.webkit.messageHandlers.bio12Bridge.postMessage({ action: 'printPage' });
              } catch (_) {}
            }
          };

          function notifyTheme() {
            try {
              var t = document.documentElement.getAttribute('data-theme') || 'dark';
              window.webkit.messageHandlers.bio12Bridge.postMessage({ action: 'setTheme', theme: t });
            } catch (_) {}
          }

          document.addEventListener('DOMContentLoaded', function () {
            notifyTheme();
            try {
              var obs = new MutationObserver(notifyTheme);
              obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
            } catch (_) {}
          });
        })();
        """

        let script = WKUserScript(
            source: bridgeSource,
            injectionTime: .atDocumentStart,
            forMainFrameOnly: true
        )
        contentController.addUserScript(script)
        config.userContentController = contentController

        let webView = WKWebView(frame: .zero, configuration: config)
        webView.navigationDelegate = context.coordinator
        webView.uiDelegate = context.coordinator
        webView.isOpaque = false
        webView.backgroundColor = UIColor(red: 11.0 / 255.0, green: 17.0 / 255.0, blue: 32.0 / 255.0, alpha: 1.0)
        webView.scrollView.backgroundColor = webView.backgroundColor
        webView.scrollView.bounces = false
        webView.scrollView.contentInsetAdjustmentBehavior = .never
        webView.allowsBackForwardNavigationGestures = false

        context.coordinator.webView = webView
        webView.load(URLRequest(url: OfflineSchemeHandler.entryURL))
        return webView
    }

    func updateUIView(_ uiView: WKWebView, context: Context) {
        let bg = isDarkTheme
            ? UIColor(red: 11.0 / 255.0, green: 17.0 / 255.0, blue: 32.0 / 255.0, alpha: 1.0)
            : UIColor(red: 241.0 / 255.0, green: 245.0 / 255.0, blue: 249.0 / 255.0, alpha: 1.0)
        uiView.backgroundColor = bg
        uiView.scrollView.backgroundColor = bg
    }

    final class Coordinator: NSObject, WKNavigationDelegate, WKUIDelegate, WKScriptMessageHandler {
        var parent: Bio12WebView
        weak var webView: WKWebView?

        init(parent: Bio12WebView) {
            self.parent = parent
        }

        // Strict 100% air-gapped offline firewall: allow ONLY local bio12:// assets
        func webView(
            _ webView: WKWebView,
            decidePolicyFor navigationAction: WKNavigationAction,
            decisionHandler: @escaping (WKNavigationActionPolicy) -> Void
        ) {
            guard let url = navigationAction.request.url else {
                decisionHandler(.cancel)
                return
            }
            let scheme = (url.scheme ?? "").lowercased()
            if scheme == OfflineSchemeHandler.scheme || scheme == "about" || scheme == "data" {
                decisionHandler(.allow)
            } else {
                decisionHandler(.cancel)
            }
        }

        // Handle JS -> Swift native calls
        func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
            guard message.name == "bio12Bridge",
                  let body = message.body as? [String: Any],
                  let action = body["action"] as? String else {
                return
            }

            switch action {
            case "scheduleReminder":
                let hour = (body["hour"] as? Int) ?? Int((body["hour"] as? Double) ?? 18)
                let minute = (body["minute"] as? Int) ?? Int((body["minute"] as? Double) ?? 0)
                ReminderManager.shared.scheduleDailyReminder(hour: hour, minute: minute)

            case "cancelReminder":
                ReminderManager.shared.cancelDailyReminder()

            case "setTheme":
                if let theme = body["theme"] as? String {
                    DispatchQueue.main.async {
                        self.parent.isDarkTheme = (theme != "light")
                    }
                }

            case "printPage":
                DispatchQueue.main.async {
                    self.presentAirPrint()
                }

            default:
                break
            }
        }

        // Support JS confirm() dialogs (e.g. reset exam / clear mistakes confirmation)
        func webView(
            _ webView: WKWebView,
            runJavaScriptConfirmPanelWithMessage message: String,
            initiatedByFrame frame: WKFrameInfo,
            completionHandler: @escaping (Bool) -> Void
        ) {
            guard let presenter = topViewController() else {
                completionHandler(true)
                return
            }
            let alert = UIAlertController(title: "زیندەزانی 12 نوێ", message: message, preferredStyle: .alert)
            alert.addAction(UIAlertAction(title: "بەڵێ", style: .destructive) { _ in completionHandler(true) })
            alert.addAction(UIAlertAction(title: "نەخێر", style: .cancel) { _ in completionHandler(false) })
            presenter.present(alert, animated: true)
        }

        func webView(
            _ webView: WKWebView,
            runJavaScriptAlertPanelWithMessage message: String,
            initiatedByFrame frame: WKFrameInfo,
            completionHandler: @escaping () -> Void
        ) {
            guard let presenter = topViewController() else {
                completionHandler()
                return
            }
            let alert = UIAlertController(title: "زیندەزانی 12 نوێ", message: message, preferredStyle: .alert)
            alert.addAction(UIAlertAction(title: "باشە", style: .default) { _ in completionHandler() })
            presenter.present(alert, animated: true)
        }

        private func presentAirPrint() {
            guard let wv = webView else { return }
            let controller = UIPrintInteractionController.shared
            let info = UIPrintInfo(dictionary: nil)
            info.outputType = .general
            info.jobName = "زیندەزانی 12 نوێ - هەنگاو بەرەو 100"
            controller.printInfo = info
            controller.printFormatter = wv.viewPrintFormatter()

            if UIDevice.current.userInterfaceIdiom == .pad {
                let rect = CGRect(x: wv.bounds.midX, y: 60, width: 1, height: 1)
                controller.present(from: rect, in: wv, animated: true, completionHandler: nil)
            } else {
                controller.present(animated: true, completionHandler: nil)
            }
        }

        private func topViewController() -> UIViewController? {
            guard let scene = UIApplication.shared.connectedScenes
                .compactMap({ $0 as? UIWindowScene })
                .first(where: { $0.activationState == .foregroundActive }),
                  var root = scene.windows.first(where: { $0.isKeyWindow })?.rootViewController else {
                return nil
            }
            while let presented = root.presentedViewController {
                root = presented
            }
            return root
        }
    }
}
