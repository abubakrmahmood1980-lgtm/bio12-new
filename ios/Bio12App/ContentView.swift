import SwiftUI

struct ContentView: View {
    @State private var isDarkTheme: Bool = true

    var body: some View {
        ZStack {
            (isDarkTheme
                ? Color(red: 11.0 / 255.0, green: 17.0 / 255.0, blue: 32.0 / 255.0)
                : Color(red: 241.0 / 255.0, green: 245.0 / 255.0, blue: 249.0 / 255.0))
                .ignoresSafeArea()

            Bio12WebView(isDarkTheme: $isDarkTheme)
                .ignoresSafeArea()
        }
        .preferredColorScheme(isDarkTheme ? .dark : .light)
    }
}
