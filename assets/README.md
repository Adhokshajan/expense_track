# Assets Folder

This folder contains the app's assets including icons, images, and other static resources.

## Required Assets

For the app to work properly, you need to add the following assets:

- `icon.png` - App icon (1024x1024px)
- `splash.png` - Splash screen image
- `adaptive-icon.png` - Android adaptive icon
- `favicon.png` - Web favicon
- `notification-icon.png` - Notification icon

## Asset Guidelines

- **App Icon**: 1024x1024px PNG format
- **Splash Screen**: 1284x2778px PNG format (iPhone X dimensions)
- **Adaptive Icon**: 1024x1024px PNG format with safe area
- **Favicon**: 32x32px PNG format
- **Notification Icon**: 96x96px PNG format

You can generate these assets using tools like:
- [Expo Icon Generator](https://docs.expo.dev/guides/app-icons/)
- [App Icon Generator](https://appicon.co/)
- [Favicon Generator](https://favicon.io/)

## Adding Assets

1. Place your asset files in this folder
2. Update the `app.json` file if you change file names
3. Run `expo start` to see the changes
