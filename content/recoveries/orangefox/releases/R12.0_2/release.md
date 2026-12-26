---
version: "R12.0_2"
release_date: "2026-12-13"
android: "Android 15+"
downloads:
  primary: "https://github.com/ziti-development/ofox_device_oneplus_ziti/releases/latest"
source: "https://github.com/ziti-development/ofox_device_oneplus_ziti"
requirements:
  firmware: "Match the OrangeFox image to your installed ROM: stock OxygenOS, LineageOS / pre-August 2026 ROMs, newer EvolutionX / VoltageOS / LunarisAOSP, or 6.12 kernel ROMs."
warnings:
  - "Use the correct OrangeFox image for your ROM — flashing the wrong boot or vendor_boot image can prevent the device from booting."
  - "Keep a copy of your current boot/vendor_boot image before flashing."
features:
  - "Builds for both stock OxygenOS and custom ROMs"
  - "High-speed flashing (about 2-3x faster)"
  - "Decryption works"
  - "MTP works"
  - "Survives ROM flashing via recovery (only on custom ROM)"
  - "Built-in Magisk installer"
  - "Built-in KernelSU, KernelSU Next and SukiSU Ultra installer (only for 6.12 kernel ROMs)"
credits:
  - "khargosxh18 — base high-speed flash implementation"
  - "@poxy_benssod — help"
  - "OrangeFox Recovery developers — reference trees and installation notes"
---

## Installation notes

### Stock OxygenOS

```bash
fastboot flash boot OrangeFox_ziti_stock_20261213.img
```

### Custom ROMs

Use the ROM's recovery folder and replace `vendor_boot` with OrangeFox.

For LineageOS and ROMs released before August 2026:

```bash
fastboot flash vendor_boot OrangeFox_ziti_dlkm*.img
```

For newer ROM releases of EvolutionX, VoltageOS and LunarisAOSP:

```bash
fastboot flash vendor_boot OrangeFox_ziti_no_dlkm*.img
```

For ROMs with a 6.12 kernel:

```bash
fastboot flash vendor_boot OrangeFox_ziti_6.12*.img
```
