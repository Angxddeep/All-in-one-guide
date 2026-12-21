---
title: Rooting your device
---

# Rooting your device
**You will need a laptop/PC for this. Your bootloader must be unlocked first.**

## Finding the boot image

1. Download and copy the respective **boot.img** to your phone:
   * **Recovery ROMs (e.g., LineageOS, PixelOS):** download the `boot.img` provided separately alongside the ROM build.
   * **Fastboot ROMs:** extract `boot.img` from the `images` folder inside the fastboot ROM, or pull it from a ROM package using payload dumper (see [this guide](https://telegra.ru/Payload-Dumper-Guide-02-15)).
   * You can also find it in your respective device's group.

2. Download and install the Magisk (or KernelSU) APK on your phone.

3. Open the Magisk (or KernelSU) app, go to **Install**, and choose **"Select and patch a file"**. Select the `boot.img` you copied onto your phone to start patching.

::: tip
For KernelSU, select the **`android12-5.10`** KMI.
:::

4. A new patched Magisk (or KernelSU) `boot.img` will be saved in your **Downloads** folder.

## Install Android Platform Tools

Run the command below for your operating system before following the flashing steps:

::: code-group

```sh [Windows]
winget install -e --id Google.PlatformTools
```

```sh [macOS]
brew install android-platform-tools
```

```sh [Linux]
sudo apt install android-sdk-platform-tools
```

:::

Alternatively, you can download **Platform Tools** from [here](https://developer.android.com/studio/releases/platform-tools).

**Install Universal ADB Drivers from [here](https://adb.clockworkmod.com/)** (optional, Windows only).

## Flashing the boot image

1. Copy the patched Magisk (or KernelSU) `boot.img` to your PC/laptop (you can rename it for convenience).

2. Open a new Terminal window in the folder containing the patched image.

3. Reboot your device into fastboot mode by pressing and holding the **Volume Down** and **Power** buttons.

4. Run the following command to verify your device is detected:

```sh
fastboot devices
```

![fastboot devices output](/img/images/fastboot-devices.png)

5. Flash the patched boot image *(replace `Magisk_boot.img` with whatever you named your file)*:

```sh
fastboot flash boot Magisk_boot.img
```

The terminal should show a finished indication.

![fastboot flash boot output](/img/images/fastboot-flash.png)

6. Restart your device:

```sh
fastboot reboot
```

![fastboot reboot output](/img/images/fastboot-reboot.png)
