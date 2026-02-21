import { setupURLPolyfill } from 'react-native-url-polyfill';
setupURLPolyfill();

import { registerRootComponent } from 'expo';
import App from './App';

registerRootComponent(App);
