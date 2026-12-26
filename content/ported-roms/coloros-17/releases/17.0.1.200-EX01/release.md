---
version: "CPH2569_17.0.1.200(EX01)"
release_date: "2026-12-18"
android: "Android 17"
build: "normal"
maintainer: penicahe
maintainer_telegram: "https://t.me/penicahe"
downloads:
  primary: "https://mega.nz/file/lcQAFYbK#npHPKrHBAV1fcrQqGiXbP6WuXgHpItOGxETfGI1zHJ4"
  mirror: "https://gofile.io/d/jquf1l2o"
requirements:
  firmware: "Unlocked bootloader, OnePlus Nord CE 3 5G (CPH2569) on OxygenOS 15 firmware"
warnings:
  - "Clean flash erases all data — back up your data before flashing."
  - "Requires an unlocked bootloader and OnePlus Nord CE 3 5G (CPH2569) on OxygenOS 15 firmware."
  - "Do NOT relock the bootloader while this ROM is installed — it will not boot."
  - "Do NOT take OxygenOS/ColorOS OTA updates on this ROM."
  - "Dirty flash is only supported from an earlier build of this ColorOS 17 port."
features:
  - "ColorOS 17 (17.0.1.200) port based on Android 17"
  - "Ported from OnePlus 13R (CPH2691IN / OP5D3B)"
  - "KernelSU Next v3.4.0-legacy + SUSFS v2.3.0 built into boot.img"
  - "December 2026 security patch"
  - "Nord punch-hole cutout and display masks"
  - "22 in-screen fingerprint animation styles"
  - "Clean flash, dirty flash and root-only methods"
credits:
  - "@penicahe — porting"
---

## Ported from

- **Device:** OnePlus 13R (CPH2691IN / OP5D3B)
- **Build:** ColorOS 17.0.1.200 (EX01) — CPH2691_11.H.35_3350_202612080029
- **Android:** 17, security patch 2026-12-01
- **Base:** Nord CE 3 OxygenOS 15.0.0.2001 vendor, odm (firmware, bootloader and modem are NOT touched)
- **Root:** KernelSU Next v3.4.0-legacy + SUSFS v2.3.0 built into `boot.img` (kernel 5.4.254)

## Requirements

- Unlocked bootloader, Nord CE 3 5G (CPH2569) on OxygenOS 15 firmware
- USB cable and Google platform-tools (`fastboot`/`adb`) on Linux or Windows
- Backup your data. A clean flash erases everything.

## Which method?

- **Clean flash** — from stock OxygenOS, another ROM, or if anything is odd. **Erases all data.**
- **Dirty flash** — from an earlier build of this ColorOS 17 port. **Keeps apps and data.**
- **Root only** — just refreshes the kernel/root. **Keeps data.**

## Clean flash (erases all data)

1. Extract the whole zip. Check files with `sha256sum -c SHA256SUMS`.
2. Switch the phone on with USB debugging, or put it in the bootloader (Vol Down + Power).
3. **Linux:** `chmod +x install_linux.sh && ./install_linux.sh`  
   **Windows:** double-click `INSTALL.bat` and choose **1** (clean flash).
4. Type `YES` when asked. It installs to the other slot, switches to it and wipes data (10–15 min).
5. First boot takes 5–10 minutes. If it opens recovery: Format data, then Reboot.

## Dirty flash (update, keeps data)

Only from an earlier build of this port (it refuses stock or other ROMs).

1. Extract the whole zip.
2. **Linux:** `chmod +x update_linux.sh && ./update_linux.sh`  
   **Windows:** double-click `UPDATE.bat` (or `INSTALL.bat` and choose **2**).
3. Type `YES`. It flashes only the 11 system-side partitions of the current slot (about 5 min). Boot, vendor, odm, firmware and your data are not touched.
4. First boot after an update takes 3–8 minutes. If it does not boot in 15 minutes, do a clean flash.

## Root only (no data loss)

```bash
adb reboot bootloader
fastboot flash boot_a boot.img   # use boot_b if your active slot is b
fastboot reboot
```

## After first boot

Install `KernelSU_Next_v3.4.2_33355-release.apk` (the manager). For root hiding, install the `sidex15` susfs4ksu module from the manager.

## Safety

- Do **NOT** relock the bootloader while this ROM is installed. It will not boot.
- Do **NOT** take OxygenOS/ColorOS OTA updates on this ROM.

## What is in this build

### Base port work

- 13R system, system_ext, product and `my_*` partitions adapted to the Nord (device identity, Nord display and panel settings, density 480, Nord audio/haptic/radio values)
- 32-bit runtime and libraries for the Nord vendor, VNDK v30, SELinux 30.0 mapping
- OTA, COTA, RomUpdate and update apps removed

### Fixes carried and re-applied on 17.0.1.200

- SIM 1 power-off on screen off/on (ISubsysRadio IDs remapped in the three subsystem jars)
- Browser / WebView freeze (native sandbox fallback in `services.jar`)
- IMS retry storm and high CPU (`oplus-ims-ext.jar`, `ims.apk` class loader)
- Lock screen and unlock at 120 Hz, touch idle off, Chrome 120 Hz, shorter unlock animation
- Ringtones, alert slider, SELinux service denials, HDR freeze, traced loop, CWB polling
- Charging animation crash and restart (SystemUI native libs)
- Patched SystemUI accepted at boot (signature handling for `com.android.systemui` in `services.jar`)

### New in 17.0.1.200

- Nord punch-hole cutout (centred) and the Nord panel's rounded-corner / camera-hole masks
- Google services config overlays loaded (WebView provider list for Google sign-in)
- 22 in-screen fingerprint animation styles installed
- Region overlay boot-crash fix
- December 2026 security patch

## Support

Support group: [@OnePlusNordCE35G](https://t.me/OnePlusNordCE35G)
