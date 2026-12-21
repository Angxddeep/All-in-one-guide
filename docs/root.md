---
title: Rooting your device
---

# Rooting your device
**You will need a laptop/PC for this. Bootloader must be unlocked for this.**

## Finding boot image:

1. Download and copy the respective **boot.img** to your phone:
   * **Recovery ROMs (e.g., LineageOS, PixelOS):** download the `boot.img` provided separately alongside the ROM build.
   * **Fastboot ROMs:** extract `boot.img` from the `images` folder inside the fastboot ROM, or pull it from a ROM package using payload dumper (see [this guide](https://telegra.ru/Payload-Dumper-Guide-02-15)).
   * You can also find it in your respective device's group.

2. Download and Install the Magisk (or KernelSU) apk on your phone. 

3. Open Magisk (or KernelSU) App, and go to install option, choose, "select and patch a file", select the **boot.img** that you copied onto the phone before. Patching process will start.

::: tip
For KernelSU, select the **`android12-5.10`** KMI
:::

4. A new patched Magisk (or KernelSU) **boot.img** should be saved in downloads folder. 

### Prerequisite: Install Android Platform Tools

Run the command below for your operating system before following the instructions:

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

Alternately, you can Download **Platform tools** on your PC from [here](https://developer.android.com/studio/releases/platform-tools)


**Install universal ADB Drivers as well from, [here](https://adb.clockworkmod.com/)**(Optional)
***

## Flashing boot image

1. Copy the patched Magisk (or KernelSU) **boot.img** to your PC in your laptop or PC. You can rename the patched image for your own convenience. 

2. Open a new Terminal Window  

3. Reboot device in fastboot mode by pressing and holding volume down and power button. 

4. Type the following commands in Terminal.

```sh
fastboot devices
```

Your device should be detected in Terminal.

![fastboot devices output](/img/images/fastboot-devices.png)

5. Type the
**Flash The Respective Boot Images**
Flash the Patched `boot.img`:
```sh
fastboot flash boot Root_boot.img
```

Command window should show a finished indication. 

![fastboot flash boot output](/img/images/fastboot-flash.png)

From here, you can go ahead and restart using the command: 
```sh
fastboot reboot
```

![fastboot reboot output](/img/images/fastboot-reboot.png)
