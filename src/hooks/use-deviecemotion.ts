import { DeviceMotion } from "expo-sensors";
import { useEffect, useState } from "react";

export function useDeviceMotion() {
  const [available, setAvailable] = useState<Boolean | null>(null);
  const [x, setX] = useState(0);
  const [y, setY] = useState(0);
  const [z, setZ] = useState(0);
  useEffect(() => {
    let subscribe: { remove: () => void } | undefined;
    (async () => {
      const isAvailable = await DeviceMotion.isAvailableAsync();
      setAvailable(isAvailable);
      if (!isAvailable) return;
      await DeviceMotion.setUpdateInterval(100);
      subscribe = await DeviceMotion.addListener((data) => {
        setX(data.rotation?.alpha ?? 0);
        setY(data.rotation?.beta ?? 0);
        setZ(data.rotation?.gamma ?? 0);
      });
    })();
    return () => subscribe?.remove();
  }, []);
  return { available, x, y, z };
}
