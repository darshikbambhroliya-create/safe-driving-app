import { Gyroscope } from "expo-sensors";
import { useEffect, useState } from "react";

export function useGyroScope() {
  const [available, setAvailable] = useState<Boolean | null>(null);
  const [x, setX] = useState(0);
  const [y, setY] = useState(0);
  const [z, setZ] = useState(0);
  useEffect(() => {
    let subscribe: { remove: () => void } | undefined;
    (async () => {
      const isAvailable = await Gyroscope.isAvailableAsync();
      setAvailable(isAvailable);
      if (!isAvailable) return;
      Gyroscope.setUpdateInterval(100);
      subscribe = Gyroscope.addListener((data) => {
        setX(data.x);
        setY(data.y);
        setZ(data.z);
      });
    })();
    return subscribe?.remove();
  }, []);
  return {
    available,
    x,
    y,
    z,
  };
}
