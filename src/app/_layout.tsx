import '../global.css';
import { Slot } from 'expo-router';
import { configureReanimatedLogger } from 'react-native-reanimated';
import {
  useFonts,
  Arimo_400Regular,
  Arimo_500Medium,
  Arimo_600SemiBold,
  Arimo_700Bold,
} from '@expo-google-fonts/arimo';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync().catch(() => {});

// Disable strict mode in Reanimated logger to suppress reading from value during render warnings
configureReanimatedLogger({
  strict: false,
});

export default function RootLayout() {
  const [loaded, error] = useFonts({
    'Arimo-Regular': Arimo_400Regular,
    'Arimo-Medium': Arimo_500Medium,
    'Arimo-SemiBold': Arimo_600SemiBold,
    'Arimo-Bold': Arimo_700Bold,
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync().catch(() => {});
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  return <Slot />;
}
