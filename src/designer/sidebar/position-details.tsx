import {XYPosition} from "@/designer/types";
import Dimension from "@/designer/dimension";
import {useUnitPreference} from "@/designer/unit-prefs-context";

type Props = {
  position: XYPosition;
  setPosition: (position: XYPosition) => void;
}

export default function PositionDetails({position, setPosition}: Props) {
  const {useImperial} = useUnitPreference();
  const smallIncrement = useImperial ? 25.4 / 32 : 1; // 1/32 inch or 1mm
  const largeIncrement = useImperial ? 25.4 : 10; // 1 inch or 10mm
  const veryLargeIncrement = useImperial ? 25.4 * 12 : 100; // 1 inch or 10mm

  function nudge(dx: number, dy: number) {
    return (event: React.MouseEvent<HTMLButtonElement>) => {
      const increment = event.shiftKey ? event.altKey ? veryLargeIncrement : largeIncrement : smallIncrement;
      setPosition({
        x: position.x + dx * increment,
        y: position.y + dy * increment,
      });
    };
  }

  const nudgeLeft = nudge(-1, 0);
  const nudgeUp = nudge(0, -1);
  const nudgeRight = nudge(1, 0);
  const nudgeDown = nudge(0, 1);

  return (
    <>
      <div>X:
        <Dimension millimeters={position.x}/>
        <button onClick={nudgeLeft}>-</button>
        <button onClick={nudgeRight}>+</button>
      </div>
      <div>Y:
        <Dimension millimeters={position.y}/>
        <button onClick={nudgeUp}>-</button>
        <button onClick={nudgeDown}>+</button>
      </div>
    </>
  );
}
