import type {KonvaEventObject} from "konva/lib/Node";

/**
 * Props for a shape that can be clicked and double-clicked, by mouse or by finger. Konva reports the two separately.
 */
export function pressHandlers(onPress: () => void, onDoublePress: () => void) {
  return {
    onClick: onPress,
    onTap: ({evt}: KonvaEventObject<TouchEvent>) => {
      // Otherwise the browser follows the tap with a click, which would undo it.
      if (evt.cancelable) evt.preventDefault();
      onPress();
    },
    onDblClick: onDoublePress,
    onDblTap: onDoublePress,
    // By default, Konva cancels a touch as it starts, so the page and the drawing couldn't be scrolled from a shape.
    preventDefault: false,
  };
}
