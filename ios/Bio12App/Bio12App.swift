import SwiftUI
import UserNotifications

@main
struct Bio12App: App {
    init() {
        UNUserNotificationCenter.current().delegate = ReminderManager.shared
    }

    var body: some Scene {
        WindowGroup {
            ContentView()
        }
    }
}
