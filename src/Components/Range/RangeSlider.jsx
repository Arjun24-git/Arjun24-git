import React from "react";
import { useCallback, useEffect, useRef, useState } from "react";

const cssValues = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 1,
  gap: "2px",
  paddingTop: "10px",
};

const RangeSlider = (
  min,
  max,
  trackingColor = "#cecece",
  onChange,
  rangeColor = "#ff0303",
  valueStyle = cssValues,

  width = "300px"
) => {
  const [minVal, setMinVal] = useState(min);
  const [maxVal, setMaxVal] = useState(max);
  const minValRef = useRef(min);
  const maxValRef = useRef(max);
  const range = useRef(null);

  const getPercent = useCallback(
    (value) => Math.round(((value - min) / (max - min)) * 100),
    [min, max]
  );
  // increase/decrease Slider from left
  useEffect(() => {
    const minPercent = getPercent(minVal);
    const maxPercent = getPercent(maxValRef.current);

    if (range.current) {
      range.current.style.left = `${minPercent}%`;
      range.current.style.width = `${maxPercent - minPercent}%`;
    }
  }, [minVal, getPercent]);

  // Increase/decrease from right
  useEffect(() => {
    const minPercent = getPercent(minValRef.current);
    const maxPercent = getPercent(maxVal);

    if (range.current) {
      range.current.style.width = `${maxPercent - minPercent}%`;
    }
  }, [maxVal, getPercent]);

  // To show min and max values

  useEffect(() => {
    if (minVal !== minValRef.current || maxVal !== maxValRef.current) {
      onChange({ min: minVal, max: maxVal });
      minValRef.current = minVal;
      maxValRef.current = maxVal;
    }
  }, [minVal, maxVal, onChange]);
  return (
    <div className="w-full flex items-center justify-center flex-col space-y-14">
      <div className="w-[300px] px-4 flex items-center justify-between gap-x-5">
        <p className="text-xl text-neutral-100 font-semibold">Rs.{minVal}</p>

        <div className="flex-1 border-dashed border border-neutral-500 mt-1">
          {" "}
        </div>

        <p className="text-xl text-neutral-100 font-semibold">Rs.{maxVal}</p>

        <div className="price_range" style={{ width }}>
          <input
            className="thumb thumb-left"
            type="range"
            min={min}
            max={max}
            value={minVal}
            onChange={(e) => {
              const value = Math.min(Number(e.target.value), maxVal - 1);
              setMinVal(value);
            }}
            style={{
              width,
              zIndex: minVal > max - 100 || minVal === maxVal ? 5 : undefined,
            }}
          />

          <input
            className="thumb thumb-right"
            type="range"
            min={min}
            max={max}
            value={maxVal}
            onChange={(e) => {
              const value = Math.max(Number(e.target.value), minVal + 1);
              setMaxVal(value);
            }}
            style={{
              width,
              zIndex: minVal > max - 100 || minVal === maxVal ? 4 : undefined,
            }}
          />

          <div className="slider">
            <div
              className="track-slider"
              style={{ backgroundColor: trackingColor }}
            ></div>
            <div
              className="range-slider"
              style={{ backgroundColor: rangeColor }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RangeSlider;
