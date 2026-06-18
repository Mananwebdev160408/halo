import '../global.css';
import { Slot } from 'expo-router';
import { configureReanimatedLogger } from 'react-native-reanimated';

// Disable strict mode in Reanimated logger to suppress reading from value during render warnings
configureReanimatedLogger({
  strict: false,
});

export default function RootLayout() {
  return <Slot />;
}
