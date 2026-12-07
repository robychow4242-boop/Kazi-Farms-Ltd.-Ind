import {OfflineIndicator} from './components/OfflineIndicator';
import {PWAInstallButton} from './components/PWAInstallButton';

export default function App() {
  return (
    <>
      <PWAInstallButton />
      <OfflineIndicator />
    </>
  );
}
