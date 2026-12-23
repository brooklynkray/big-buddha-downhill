#!/usr/bin/env bash
# Opens the game on the NVIDIA card of a Linux laptop, in its own window, so it can run on Ultra.
# Browsers on Linux use the built in graphics unless they are told otherwise.
set -eu
browser=$(command -v brave || command -v google-chrome-stable || command -v chromium)
profile="${XDG_DATA_HOME:-$HOME/.local/share}/big-buddha-downhill/browser"; mkdir -p "$profile"
export __NV_PRIME_RENDER_OFFLOAD=1 __GLX_VENDOR_LIBRARY_NAME=nvidia VK_ICD_FILENAMES=/usr/share/vulkan/icd.d/nvidia_icd.json
exec "$browser" --user-data-dir="$profile" --no-first-run --ozone-platform=x11 --use-angle=vulkan --enable-features=Vulkan,VulkanFromANGLE,DefaultANGLEVulkan --ignore-gpu-blocklist --app="${1:-https://brooklynkray.github.io/big-buddha-downhill/}" "${@:2}"
