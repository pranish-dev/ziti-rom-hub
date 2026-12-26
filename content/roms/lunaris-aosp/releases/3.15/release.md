---
version: "3.15"
release_date: "2026-12-26"
android: "Android 16"
qpr: "QPR2"
build_type:
  - GMS
  - Vanilla
maintainer: "okkotsu"
maintainer_telegram: "https://t.me/okkotsu66"
downloads:
  primary: "https://sourceforge.net/projects/ziti-lunaris-aosp-unofficial"
  mirror: "https://gofile.io/d/PIu0TSqw"
  changelog: "https://github.com/Lunaris-AOSP/changelogs#0712---with-android-17-qpr2-changes-merge"
requirements:
  arb: "Installing Custom rom for first time ? Read warnings before proceeding"
warnings:
  - "Clean flash is mandatory when coming from OxygenOS or another ROM."
clean_flash: true
backup_required: true
features:
  - "Fixed 5GHz WiFi connection issue"
  - "Fixed no call audio issues"
  - "Fixed low sound compared to original kernel"
  - "Fixed screen recording"
  - "Fixed video sharing"
  - "Fixed video playback issues"
  - "Fixed random SystemUI crashes"
  - "Fixed graphics glitches in some games"
  - "SELinux Enforcing"
  - "Signed build"
  - "OPlus Cam"
  - "Sony Dolby blobs with LunarisDolby UI"
  - "IR Remote"
credits:
  - "@pjgowtham — base trees"
  - "@Loid_ok — fixes and help"
  - "@sachinpawar_07 — base of DeviceExtras"
---

## Highlights

- Fixed 5GHz WiFi connection issue
- Fixed no call audio issues
- Fixed low sound compared to original kernel
- Fixed screen recording
- Fixed video sharing
- Fixed video playback issues
- Fixed random SystemUI crashes
- Fixed graphics glitches in some games
- And more!

## Installation notes

1. Boot into the recovery provided with the ROM.
2. Format data if coming from OxygenOS, another ROM, or a previous major version.
3. Flash the ROM zip, then flash GApps **only** if you downloaded the Vanilla build.
4. Reboot, and let the first boot settle for a few minutes.

> Do not use OrangeFox recovery with this build until it receives an update.
>
> Root users: [Ampere Kernel v3.1](https://ziti.pranish.info.np/kernels/ampere/3.1) is supported — flash it for KernelSU support.
