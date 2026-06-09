import NetInfo from '@react-native-community/netinfo';
import { onlineManager } from '@tanstack/react-query';

/**
 * Bridge NetInfo connectivity into React Query's onlineManager so mutations
 * pause while offline and auto-resume when connectivity returns. Imported for
 * its side effect once at app startup.
 */
onlineManager.setEventListener((setOnline) =>
  NetInfo.addEventListener((state) => {
    setOnline(!!state.isConnected && state.isInternetReachable !== false);
  }),
);
