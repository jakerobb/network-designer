import {Face, Feature, FeaturePosition, FeatureTypeDetails, Port, PortSpecs} from "@/designer/types";

type SpreadParams<T> = {
  startIndex: number;
  endIndex: number;
  step?: number;
  startX: number;
  endX: number;
  y: number;
  rotation?: number;
  face: Face;
  specs: T;
}

function spread<T>({startIndex, endIndex, step = 1, startX, endX, y, rotation, face, specs}: SpreadParams<T>): Array<T & { number: number; position: FeaturePosition }> {
  const ports: Array<T & { number: number; position: FeaturePosition }> = [];
  let x = startX;
  const portCount = Math.floor((endIndex - startIndex) / step) + 1;
  const xStep = (endX - startX) / (portCount - 1);
  for (let index = startIndex; index <= endIndex; index += step) {
    ports.push({...specs, number: index, position: {x, y, rotation, face}});
    x += xStep;
  }
  return ports;
}

export function spreadPorts(params: SpreadParams<PortSpecs>): Array<Port> {
  return spread(params);
}

export function spreadFeatures(params: SpreadParams<FeatureTypeDetails>): Array<Feature> {
  return spread(params);
}
