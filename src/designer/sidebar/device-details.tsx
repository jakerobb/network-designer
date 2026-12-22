import {Device, Port} from "@/designer/types";
import styles from "./style.module.css";

type Props = {
  device: Device;
}

export default function DeviceDetails({device}: Props) {
  const dataPorts = device.definition.ports.filter((port) => port.carries === "data" || port.carries === "both");
  const frontPorts = dataPorts.filter((port) => port.position.face === "front");
  const backPorts = dataPorts.filter((port) => port.position.face === "back");

  return (
    <div>
      <div>
        <span>Device Type</span>
        <span>{device.definition.displayName}</span>
      </div>
      <div className={styles.ports}>
        {frontPorts.length > 0 && (
          <>
            <div>Front Ports</div>
            {frontPorts.map((port, i) => (
              <div key={i} className={styles.portDetails}>
                {port.number > 0 && (<span className={styles.portNumber}>{port.number}</span>)}
                <span className={styles.portType}>{port.type}</span>
                {port.label && (<span className={styles.portLabel}>{port.label}</span>)}
                <PortSpeeds port={port}/>
              </div>
            ))}
          </>
        )}
        {backPorts.length > 0 && (
          <>
            <div>Back Ports</div>
            {backPorts.map((port, i) => (
              <div key={i} className={styles.portDetails}>
                {port.number > 0 && (<span className={styles.portNumber}>{port.number}</span>)}
                <span className={styles.portType}>{port.type}</span>
                {port.label && (<span className={styles.portLabel}>{port.label}</span>)}
                <PortSpeeds port={port} />
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}

function PortSpeeds({ port }: { port: Port }) {
  if (port.speeds.length === 0) {
    return null;
  }
  function portSpeeds(port: Port) {
    return (
      <>
        {port.speeds.sort((a, b) => b - a).map(portSpeed).join(' / ')}
      </>
    );
  }

  function portSpeed(speed: number): string {
    switch (speed) {
      case 100000:
        return "100G";
      case 25000:
        return "25G";
      case 10000:
        return "10G";
      case 5000:
        return "5G";
      case 2500:
        return "2.5G";
      case 1000:
        return "1G";
      default:
        return speed + "M";
    }
  }

  return (
    <>
      <span className={styles.portSpeeds}>({portSpeeds(port)})</span>
    </>
  );
}
