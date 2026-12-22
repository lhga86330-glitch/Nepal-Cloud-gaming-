NEPAL CLOUD GAMING - ANDROID APP SOURCE

This is an Android Studio project wrapping the current demo gaming website in a WebView.
It is source code, NOT a compiled APK. The streaming backend is not connected.

BUILD APK:
1. Install Android Studio on a computer.
2. Open this folder (NepalCloudGamingAndroid) in Android Studio.
3. Let Gradle sync and install the requested Android SDK (API 35).
4. Select Build > Build Bundle(s) / APK(s) > Build APK(s).
5. Android Studio will show the generated APK location, normally:
   app/build/outputs/apk/debug/app-debug.apk

The app currently opens its bundled demo catalogue offline. It does not run PS5 games
or provide 4K/60 FPS streaming. Actual game streaming needs a compatible legal host
and network/backend integration.
