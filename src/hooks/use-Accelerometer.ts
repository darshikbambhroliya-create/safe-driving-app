import { Accelerometer } from "expo-sensors";
import { useEffect, useState } from "react";
export function useAccelerometer() {
  const [available, setAvailable] = useState<Boolean | null>(null);
  const [x, setX] = useState(0);
  const [y, setY] = useState(0);
  const [z, setZ] = useState(0);

  useEffect(() => {
    let subscribe: { remove: () => void } | undefined;
    (async () => {
      const isAvailable = await Accelerometer.isAvailableAsync();
      setAvailable(isAvailable);
      if (!isAvailable) return;
      await Accelerometer.setUpdateInterval(100);
      subscribe = Accelerometer.addListener((data) => {
        setX(data.x);
        setY(data.y);
        setZ(data.z);
      });
    })();
    return () => subscribe?.remove();
  }, []);

  return { available, x, y, z };
}
