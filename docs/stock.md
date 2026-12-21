---
title: Flashing stock ROM
---

# Flashing stock ROM
MIUI / HyperOS official fastboot ROM flashing method by [@ChrisCatto](https://t.me/ChrisCatto).

**THIS GUIDE APPLIES ONLY TO OFFICIAL MIUI / HYPEROS FASTBOOT ROMS, NOT CUSTOM ROMS LIKE OPMOD OR PAPER OS.**

## Requirements

* A PC/laptop (Windows)
* A USB cable
* An unlocked bootloader

## Getting the fastboot ROM

Get the latest fastboot ROM from the group by sending `/fastboot xaga`, or download it from [here](https://xmfirmwareupdater.com/hyperos/xaga/). Make sure the ROM you download is a **fastboot ROM** and not a recovery ROM.

::: warning
The ROM must be extracted directly to `C:\` without any subfolders.
:::

## Installing Mi Flash Tool

1. Download and unzip the latest version of **Mi Flash Tool** from [here](https://xiaomiflashtool.com/).

2. Run Mi Flash Tool.

::: warning
If you get the error shown below, create a `log` folder in the unzipped Mi Flash Tool directory.
:::

![error](/img/images/miflasherror.png)

## Flashing process

1. Reboot your phone into fastboot mode by pressing and holding the **Power** and **Volume Down** buttons.

2. Once your phone is in fastboot mode, connect it to your PC/laptop.

3. In the bottom-right corner of Mi Flash Tool, there are 3 radio buttons:

* **Clean all and lock** — flashes the stock ROM, wipes user data, and relocks the bootloader.
* **Clean all** — wipes user data and flashes the stock ROM without relocking the bootloader.
* **Save user data** — flashes the stock ROM while keeping existing user data (only works if the ROM version matches the one already installed on your device).

4. In the top-left corner, click **Select**, choose the extracted fastboot firmware folder, and click **OK**.

5. Click **Refresh** and your device should be detected. If it isn't, try installing the drivers from the **Driver** section at the top left.

6. Click **Flash** to start flashing.

The flashing process typically takes around 300–600 seconds. It can occasionally take longer, which is fine as long as the device boots into the system. If you chose not to lock the bootloader, an error may pop up when flashing finishes; you can ignore it. If you get a timeout error, install the [20181115 version](https://xiaomiflashtool.com/download/xiaomi-flash-tool-20181115) of Mi Flash Tool and repeat the process.

If you are stuck, ask for help in the [support group](https://t.me/XAGASupport).
