---
version: "6.4 Official"
release_date: "2026-12-23"
android: "Android 17"
qpr: "CinnamonBun"
build_type:
  - Vanilla
maintainer: "okkotsu"
maintainer_telegram: "https://t.me/okkotsu66"
downloads:
  primary: "https://sourceforge.net/projects/voltage-os/files/ziti/voltage-6.4-ziti-20261223-0550-OFFICIAL.zip/download"
  mirror: "https://gofile.io/d/B0kdbGI9"
  changelog: "https://raw.githubusercontent.com/VoltageOS/android_vendor_voltageota/cfc07dac2b8253ed7e4da79537e39bca9baf6f59/changelog_ziti.txt"
  recovery: "https://sourceforge.net/projects/voltage-os/files/ziti/recovery/recovery_voltage-ziti-20260917-0844.zip/download"
requirements:
  arb: "Installing Custom rom for first time ? Read warnings before proceeding"
warnings:
  - "Users on stock 1301+ builds must follow the migration notes before flashing."
  - "Clean flash is mandatory when coming from OxygenOS or another ROM."
clean_flash: false
backup_required: true
features:
  - "OTA pushed"
  - "SELinux Enforcing"
  - "Signed build"
  - "OPlus Camera"
  - "IR Remote"
  - "Sony Dolby"
credits:
  - "@pjgowtham — base trees"
  - "@Loid_ok — fixes and help"
  - "@MIUI_users_r_GAY (switchoff) — Dolby"
  - "@GhostRX89 — Dolby"
---

## Highlights

- [Sandboxed gapps recommended](https://t.me/voltageos/93019)

## Installation notes

1. Boot into recovery (use the linked recovery) and take a full backup.
2. Format data if coming from OxygenOS, another ROM, or a previous major version.
3. Flash the ROM zip, then flash GApps **only** if you downloaded the Vanilla build.
4. Reboot, and let the first boot settle for a few minutes.

> Root users: use [Ampere Kernel](https://ziti.pranish.info.np/kernels/ampere) for BakaSU and SusFS.

## Known issues

- Widevine L1 certification may drop to L3.
- OPlus Camera might crash in portrait mode with human subject.
