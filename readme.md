
# Project Installation and Running Guide

## Preparation

### Installing Node.js and npm

1. Download and install minimum version 18 [Node.js](https://nodejs.org/) (includes npm).

### Installing Yarn

```bash
npm install -g yarn
```

### Installing Expo CLI

```bash
yarn global add expo-cli
```

### Installing EAS CLI

```bash
yarn global add eas-cli
```

### Authenticating with Expo

```bash
eas login
```

You can configure eas in the `eas.json` file (these are the build and upload settings for the project in Expo). Here is a link to the documentation for setting up the `eas.json` file.

## Installing Project Dependencies

```bash
yarn install
```

## Running and Building the Project

### Running the Project on a Local Server

```bash
npx expo start
```

### Building the Project with EAS Build

To create builds, use the following command:

```bash
eas build --platform all
```

To create a build for a specific platform, use:

```bash
eas build --platform ios
```
(When building the iOS version, you need to give the Apple account used for the build access to developer certificates, iOS Distribution)

or

```bash
eas build --platform android
```

### Updating Builds in the Expo App

To update builds and get new changes:

```bash
eas update --branch <branch-name>
```

### Publishing Updates

```bash
eas update --branch <branch-name> --message "Description of changes"
```

Changes to the app versions and adding permissions can be found in the `app.json` file. After the build is ready, you need to download it from expo.dev.

For Android, you can simply add it through the dialog window and upload it to the Google Play Console for business | Launch & monetize your apps.

For iOS, it is added through the Transporter app, after which this build will appear in App Store Connect.
