/**
 * @format
 */

import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';
import messaging from '@react-native-firebase/messaging';

// ၁။ Background သို့မဟုတ် App ပိတ်ထားချိန်အတွက် Handler
// ဒီ function က App icon ကို မနှိပ်ရသေးခင် နောက်ကွယ်မှာ အလုပ်လုပ်ပေးမှာပါ
messaging().setBackgroundMessageHandler(async remoteMessage => {
  console.log('Message handled in the background!', remoteMessage);

});

AppRegistry.registerComponent(appName, () => App);
AppRegistry.registerComponent('notification', () => App);