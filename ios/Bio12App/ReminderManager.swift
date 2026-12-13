import Foundation
import UserNotifications

/// 100% offline daily study reminder scheduler powered by UNUserNotificationCenter.
final class ReminderManager: NSObject, UNUserNotificationCenterDelegate {
    static let shared = ReminderManager()

    private let notificationID = "bio12_daily_study_reminder"
    private let keyEnabled = "bio12_ios_reminder_enabled"
    private let keyHour = "bio12_ios_reminder_hour"
    private let keyMinute = "bio12_ios_reminder_minute"

    private override init() {
        super.init()
    }

    func scheduleDailyReminder(hour: Int, minute: Int) {
        let clampedHour = max(0, min(23, hour))
        let clampedMinute = max(0, min(59, minute))

        let defaults = UserDefaults.standard
        defaults.set(true, forKey: keyEnabled)
        defaults.set(clampedHour, forKey: keyHour)
        defaults.set(clampedMinute, forKey: keyMinute)

        let center = UNUserNotificationCenter.current()
        center.requestAuthorization(options: [.alert, .sound, .badge]) { [weak self] granted, _ in
            guard let self = self, granted else { return }

            center.removePendingNotificationRequests(withIdentifiers: [self.notificationID])

            let content = UNMutableNotificationContent()
            content.title = "زیندەزانی 12 نوێ — هەنگاو بەرەو 100 🧬"
            content.body = "کاتی خوێندنی ڕۆژانەت هات! پێداچوونەوەی فلاش کارت و پرسیارە وزارییەکان بکە 🎯"
            content.sound = .default

            var dateComponents = DateComponents()
            dateComponents.hour = clampedHour
            dateComponents.minute = clampedMinute

            let trigger = UNCalendarNotificationTrigger(dateMatching: dateComponents, repeats: true)
            let request = UNNotificationRequest(identifier: self.notificationID, content: content, trigger: trigger)
            center.add(request, withCompletionHandler: nil)
        }
    }

    func cancelDailyReminder() {
        let defaults = UserDefaults.standard
        defaults.set(false, forKey: keyEnabled)

        let center = UNUserNotificationCenter.current()
        center.removePendingNotificationRequests(withIdentifiers: [notificationID])
        center.removeDeliveredNotifications(withIdentifiers: [notificationID])
    }

    // Show notification banner cleanly even when app is open in foreground
    func userNotificationCenter(
        _ center: UNUserNotificationCenter,
        willPresent notification: UNNotification,
        withCompletionHandler completionHandler: @escaping (UNNotificationPresentationOptions) -> Void
    ) {
        completionHandler([.banner, .sound])
    }
}
