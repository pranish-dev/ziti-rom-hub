---
version: "v3.1"
release_date: "2026-12-26"
android: "Android 16 & 17"
linux: "6.12"
kernel_su: "KernelSU Next v3.3.2"
susfs: "SusFS v2.4.0"
supported_roms:
  - "ROMs with kernel 6.12 only"
  - "LunarisAOSP 3.15"
downloads:
  primary: "https://sourceforge.net/projects/ziti-lunaris-aosp-unofficial/files/ampere/AmpereKernel-3.1.zip/download"
source: "https://github.com/ziti-resources/kernel_oneplus_sm8350"
ksu: true
---

## Changelog

- Synced latest fixes
- KernelSU v3.3.2
- SusFS v2.4.0
- NoMount v2.4.0

> **Note:** Compatible ONLY with 6.12 kernel ROMs.

## KernelSU

- [KernelSU download](https://t.me/OnePlusNordCE35G/131239)

## Installation notes

1. Reboot into recovery.

   ```bash
   adb reboot recovery
   ```

2. Sideload the AmpereKernel zip.

   ```bash
   adb sideload <AmpereKernel>.zip
   ```

3. Reboot to device.
