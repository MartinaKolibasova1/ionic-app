import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'io.beepo.starter',
  appName: 'myApp',
  webDir: 'www',
  server: {
    androidScheme: 'https',
    iosScheme: 'http',
    hostname: '172.16.98.129',
    url: 'http://172.16.98.129:4201',
    allowNavigation: [
      '*.googleapis.com',
      '*.google.com',
      '*.firebase.com',
      '*.firebaseapp.com',
      'developers.google.com'
    ]
  },
  plugins: {
    "PushNotifications": {
      "presentationOptions": ["badge", "sound", "alert"]
    }
  },
  ios: {
    scheme: 'myApp',
    contentInset: 'automatic',
    allowsLinkPreview: false,
    scrollEnabled: true,
    backgroundColor: '#9179EE'
  }
};

export default config;
