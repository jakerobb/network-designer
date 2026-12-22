import {useUnitPreference} from "@/designer/unit-prefs-context";
import React from "react";

type Props = {
  millimeters: number;
}

function asReducedFraction(value: number) {
  let numerator = Math.floor(value * 32);
  let denominator = 32;

  if (numerator === 0) {
    return "";
  }

  // console.log(`Reducing fraction for value: ${value}, initial fraction: ${numerator}/${denominator}`);
  while (denominator % 2 === 0 && numerator % 2 === 0) {
    numerator /= 2;
    denominator /= 2;
  }
  // console.log(`Reduced fraction: ${numerator}/${denominator}`);

  return `${numerator}/${denominator}`;
}

function decimalAsFractional(value: number): string {
  // console.log(`Converting to fraction: ${value}`);
  const integerPart = Math.floor(value);
  const fractionPart = value - integerPart;
  // console.log(`Integer part: ${integerPart}, Fraction part: ${fractionPart}`);
  if (fractionPart < 1 / 64) {
    // console.log(`Fraction part is negligible, returning integer part only`);
    return `${integerPart}`;
  }

  const reducedFraction = asReducedFraction(fractionPart);
  if (integerPart === 0) {
    return reducedFraction;
  }
  return `${integerPart} ${asReducedFraction(fractionPart)} in`;
}

export function mmToFriendlyUnits(mm: number, useImperial: boolean): string {
  mm += 0.001; // Add small value to avoid floating point precision issues
  if (mm < 0) {
    return "-" + mmToFriendlyUnits(-mm, useImperial);
  }
  if (useImperial) {
    // console.log(`Converting ${mm} mm to imperial units`);
    const inches = mm / 25.4;
    // console.log(`Converted to inches: ${inches}`);
    if (inches >= 12) {
      // console.log(`Inches >= 12, converting to feet`);
      const feet = Math.floor(inches / 12);
      const remainingInches = (inches % 12);
      // console.log(`Feet: ${feet}, Remaining inches: ${remainingInches}`);
      if (remainingInches < 1/64) {
        // console.log(`Inches are negligible, returning feet`, feet, remainingInches);
        return feet + " ft";
      }
      // console.log(`Remaining inches: ${remainingInches}`);
      return `${feet} ft ${decimalAsFractional(remainingInches)}`;
    }
    return decimalAsFractional(inches);
  } else {
    if (mm > 1000) {
      return (mm / 1000).toFixed(3) + " m";
    }
    if (mm > 100) {
      return (mm / 10).toFixed(1) + " cm";
    } else {
      return mm.toFixed(0) + " mm";
    }
  }
}

export default function Dimension({millimeters}: Props) {
  const {useImperial} = useUnitPreference();

  return (
    <>
      {mmToFriendlyUnits(millimeters, useImperial)}
    </>
  );
}
