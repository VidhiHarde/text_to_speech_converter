# Text-to-Speech Converter - React Native

### Project Overview
A utility-focused mobile application that converts user-inputted text into audible speech. This project explores the integration of native system services within a **React Native** environment using the Expo ecosystem.

### Key Features
* **Real-time Text Processing:** Leverages React component state to capture and store user input from a `TextInput` field dynamically.
* **Native Speech Synthesis:** Integrated the `expo-speech` library to access the mobile device's native Text-to-Speech (TTS) engine.
* **Custom Styled UI:** Designed a clean interface using `react-native-elements` and custom `StyleSheet` objects, including specialized border styling and shadow effects.
* **Safe Area Management:** Utilized `SafeAreaProvider` to ensure the UI renders correctly across different device notches and system headers.

### Technologies Used
* **React Native:** Core framework for the application.
* **Expo Speech:** API for asynchronous speech synthesis.
* **React Native Elements:** For pre-built UI components like Headers.
* **JavaScript:** Managed application logic and state.

### What I Learned
* **API Integration:** Learned how to import and trigger external library functions (`Speech.speak`) based on user events.
* **State Management:** Practiced the `constructor` and `this.setState` patterns for handling data flow in class-based components.
* **Component Lifecycle:** Understanding how native modules need to be initialized and called within a mobile app.

### How to Run
1. Open the project in an Expo-managed environment.
2. Run `npm install` to install dependencies (specifically `expo-speech` and `react-native-elements`).
3. Launch via `npx expo start` and test the "Convert" button to hear the speech output.
