---
version: "3.14"
release_date: "2026-12-13"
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
  arb: "Flashing for 1301+ users? Read the warnings and #flashing_custom_rom steps before proceeding."
warnings:
  - "Users on stock 1301+ builds must follow the migration notes before flashing."
  - "Clean flash is mandatory when coming from OxygenOS or another ROM."
  - "OrangeFox recovery is recommended — make sure you flash the correct image for your ROM."
clean_flash: true
backup_required: true
features:
  - "Ported kernel version 6.12"
  - "Device Extras — Bypass Charging, Charging Speed Control"
  - "CPU & GPU frequency & Governor Control"
  - "Per-App Thermal Control"
  - "Per-App performance/battery mode"
  - "OnePlus Camera crash and TimeLapse fixes"
  - "Display fixes — brightness and proper HDR"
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

- Ported **kernel version 6.12**.
- **Device Extras:**
  - Bypass Charging
  - Charging Speed Control
  - CPU & GPU frequency & Governor Control
  - Per-App Thermal Control
  - Per-App performance/battery mode
  - & more
- **OnePlus Camera:**
  - Fixed night mode crash
  - Fixed selfie crash
  - Fixed portrait selfie crash
  - Fixed corrupted TimeLapse
- **Display:**
  - Fixed brightness changing depending on screen content
  - Proper HDR implementation
- And more!

## Installation notes

1. Download the GMS or Vanilla build and verify the files.
2. Use the recommended [OrangeFox recovery](https://ziti.pranish.info.np/recoveries/orangefox) — make sure you flash the correct image for your ROM.
3. **Clean flash is required** — format data before flashing.
4. Flash the ROM zip. Flash GApps only if you downloaded the Vanilla build.
5. Reboot, and let the first boot settle for a few minutes.

> KernelSU is not included by default — flash [Ampere Kernel](https://ziti.pranish.info.np/kernels/ampere) and get [KernelSU](https://t.me/OnePlusNordCE35G/122176) for KernelSU support.
