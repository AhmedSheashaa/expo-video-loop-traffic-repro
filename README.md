# expo-video: a looping remote video is downloaded again on every loop (Android)

1. `npm install`
2. `npx expo run:android --variant release`
3. Leave the clip looping and watch the network traffic. It never stops.
4. Tap the button to turn `useCaching` on. Traffic stops after one download of the clip (30 MB).
