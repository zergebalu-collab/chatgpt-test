# 16:8 Böjtkövető – Native iOS / Live Activity

Private-use project; no App Store distribution planned.

## Intended features
- 16-hour fasting / 8-hour eating window
- User-configurable eating window start time
- SwiftUI main screen
- Lock Screen Live Activity and Dynamic Island
- Local persistence
- No account, backend, subscription, or third-party dependencies

## Free personal-device testing caveat
A free Apple Account used as an Xcode Personal Team can install/test apps on a personal device, but provisioning expires periodically (Apple documents 7-day expiration for Personal Team provisioning profiles). This project must be built, signed, and installed using Xcode on a Mac; this repository alone cannot install the app onto an iPhone.

## Files
- `native/Shared/FastingState.swift`: shared timer model and phase calculation
- `native/App/FastingApp.swift`: SwiftUI app entry
- `native/App/ContentView.swift`: main UI
- `native/Widget/FastingLiveActivity.swift`: Lock Screen / Dynamic Island Live Activity
- `native/Widget/FastingWidgetBundle.swift`: widget bundle
- `native/Config/Info.plist`: configuration notes
- `project.yml`: XcodeGen project specification (optional generation helper)

## Build
Open on Mac with Xcode. Generate project using XcodeGen if installed (`xcodegen generate`) or create a project manually and include the source files and ActivityAttributes in both app and widget targets. Configure the Widget Extension and enable Live Activities. Sign both targets with your Personal Team. Run on your iPhone.
