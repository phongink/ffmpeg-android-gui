# FFm · FFmpeg GUI for Android

**Author · [phongink](https://github.com/phongink)**

Trim, rotate, resize and compress video or extract audio directly on Android. FFm runs FFmpeg and FFprobe offline. No Termux setup, account or network permission is required.

[**Download FFm v1.0.0**](https://github.com/phongink/ffmpeg-android-gui/releases/tag/v1.0.0) · [Tiếng Việt](#tiếng-việt) · [Build and test](#build-and-test)

| Video preview | Compression | Live export log |
| --- | --- | --- |
| <img src="docs/preview.png" width="245" alt="Rotate an Android video"> | <img src="docs/compression.png" width="245" alt="Choose codec, bitrate and estimated size"> | <img src="docs/log.png" width="245" alt="FFmpeg output and progress in Vietnamese"> |

## Install

Requires Android 8.0 or later and an updated Android System WebView. Choose **arm64** for most current phones or **universal** for other supported devices (ARMv7, ARM64, x86, x86_64). Install one APK. You can compare its SHA-256 digest with the release checksums before installing.

English is the default. Tap the globe to choose English, Tiếng Việt, 简体中文, 日本語 or 한국어.

## First export

1. Pick a video or audio file. Android grants access to that document.
2. Preview the video and choose a tool. For a trim, seek to each boundary and tap **From** and **To**. For a custom size, enter an even width or height. Unlock the ratio to set both dimensions independently.
3. Check the output dimensions and choose a compression mode.
4. Tap **Export file** and keep FFm open. Choose where to save when encoding finishes. If the destination fails, pick another location without encoding again.

| Mode | Best for | Trade-off |
| --- | --- | --- |
| No compression | Copying selected streams without re-encoding | Cuts may snap to a keyframe. Picture edits require encoding. |
| Lossless compression | Saving edited frames in FFV1/MKV or audio in FLAC | Large files and limited player support. Resizing can still remove detail. |
| Standard compression | MPEG-4/MP4 or VP9/WebM for video, MP3, AAC or Opus for audio | The percentage is a bitrate target. Actual file size can vary substantially, especially for short clips. |

The app writes a temporary file before copying the result. Allow space for both copies. Live statistics include elapsed time, speed, free space and recent FFmpeg output. Logs may include filenames. Review them before sharing.

Expert mode exposes stream selection, codec settings, FFprobe and a command editor. Custom command text and libx264/libx265 commands can be copied for use on a separate FFmpeg installation. The on-device engine runs generated arguments only. By default FFm selects the first video and audio tracks. Other tracks, subtitles and metadata may be omitted.

## Tiếng Việt

Tải bản **arm64** cho hầu hết điện thoại hiện nay. Chọn **universal** nếu máy không tương thích. Nhấn biểu tượng quả địa cầu để đổi sang tiếng Việt.

Chọn tệp, chỉnh sửa rồi nhấn **Xuất tệp**. Android cấp quyền cho từng tệp đã chọn. Giữ ứng dụng mở và chừa đủ chỗ cho tệp tạm cùng bản lưu. Nếu lưu thất bại, chọn nơi lưu khác ngay trong hộp thoại. Bạn có thể theo dõi tiến độ và sao chép nhật ký khi cần.

**Không nén** giữ nguyên dữ liệu của luồng đã chọn nhưng có thể cắt lệch. **Nén lossless** giữ chi tiết hình ảnh sau chỉnh sửa và có thể tạo tệp rất lớn. **Nén thường** cho phép chọn codec và mức giảm dung lượng dự kiến.

## Build and test

Use JDK 17, Android SDK 35 and Gradle 8.9. Run `gradle :app:assembleDebug` from the project root. Find the debug APK in `app/build/outputs/apk/debug/`.

For the UI and media smoke test, install Python 3 with Playwright, Chromium and FFmpeg with libx264, FFV1 and libvpx support. Run `python tests/smoke.py`. The test simulates the Android bridge in Chromium and runs generated arguments through desktop FFmpeg. Device-specific codec behavior, WebView playback and Android document providers still need device testing.

## Dependencies

The app bundles shared libraries from [FFmpegKit Android 16KB](https://github.com/moizhassankh/ffmpeg-kit-android-16KB), based on [FFmpegKit](https://github.com/arthenica/ffmpeg-kit) and [FFmpeg](https://ffmpeg.org/). See [third-party notices](app/src/main/assets/licenses/NOTICE.txt), [LGPL v3](app/src/main/assets/licenses/LGPL-3) and [GPL v3](app/src/main/assets/licenses/GPL-3). The Maven artifact is [ffmpeg-kit-16kb 6.1.1](https://repo.maven.apache.org/maven2/com/moizhassan/ffmpeg/ffmpeg-kit-16kb/6.1.1/). Its AAR SHA-256 is `5b8da42b87d2e63292112f81c2611d4c208bade75c591426cae0d4c5c959d522`.
