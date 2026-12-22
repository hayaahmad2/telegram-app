# Telegram UI Clone (React Native + Expo SDK 58)

20 screens based on Telegram for Android, using local sample data and images.

## Setup
```bash
npm install
npx expo start
```
Scan the QR code with a compatible version of Expo Go.

**Demo verification code:** `12345`

## Structure
- `App.js`: navigation and shared state
- `src/screens`: app screens
- `src/components`: reusable components
- `assets`: sample photos

## AI usage
**Prompt:** I shared the project description and wrote "رياكت".

**Output:** Claude generated a React Native app with 20 screens,
including a reusable Bubble component (src/components/Bubble.js).

**Changes:** Claude then split the code into screens and components
and switched the online images to local photos that I chose.
**Prompt 2:** I asked Claude to make the bubble corners closer to
Telegram Android. I pasted its one-line change into Bubble.js.