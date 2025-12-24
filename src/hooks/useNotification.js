import { useEffect } from 'react';
import { Alert, PermissionsAndroid, Platform, Linking } from 'react-native';
import messaging from '@react-native-firebase/messaging';

export const useNotification = () => {

  const requestAndroidPermission = async () => {

    if (Platform.OS === 'android' && Platform.Version >= 33) {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
      );
      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        getFCMToken();
      }
    } else {
      getFCMToken();
    }
  };

  const getFCMToken = async () => {
    try {
      await messaging().registerDeviceForRemoteMessages();
      const token = await messaging().getToken();
      if (token) console.log('FCM Token:', token);
    } catch (error) {
      console.log('Token error:', error);
    }
  };

  useEffect(() => {
    requestAndroidPermission();

    // ၁။ Foreground: App ဖွင့်ထားတုန်း Noti လာရင်
    const unsubscribe = messaging().onMessage(async remoteMessage => {
      Alert.alert(
        remoteMessage.notification?.title,
        remoteMessage.notification?.body
      );
    });

    // ၂။ Background: App က နောက်ကွယ်ရောက်နေတုန်း Noti ကို Click ရင်
    messaging().onNotificationOpenedApp(remoteMessage => {

      console.log('--- Full Notification Data ---');
  console.log(remoteMessage.data);
  console.log('-----------------------------');
     handleNotificationClick(remoteMessage);
    });

    // ၃။ Quit State: App လုံးဝပိတ်ထားတုန်း Noti ကို Click ပြီး App ကို ဖွင့်ရင်
    messaging()
      .getInitialNotification()
      .then(remoteMessage => {
        if (remoteMessage) {
          handleNotificationClick(remoteMessage);
        }
      });

    return unsubscribe;
  }, []);

  const handleNotificationClick = (remoteMessage) => {
    // URL Scheme သုံးပြီး သွားချင်တဲ့ page ကို ညွှန်းတာပါ
    // ဥပမာ: myapp://details/42
    const itemId = remoteMessage.data?.itemId;
    if (itemId) {
      Linking.openURL(`myapp://details/${itemId}`);
    }
  };
};