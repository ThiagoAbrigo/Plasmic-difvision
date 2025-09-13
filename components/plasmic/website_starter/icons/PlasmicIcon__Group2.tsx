/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export type Group2IconProps = React.ComponentProps<"svg"> & {
  title?: string;
};

export function Group2Icon(props: Group2IconProps) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 32 34"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M3.949 18.536a.88.88 0 0 1 0-1.24l8.156-8.157-1.416-1.416a1.107 1.107 0 0 0-1.566 0L.758 16.088a2.584 2.584 0 0 0 0 3.656l13.598 13.598 1.406-1.406a1.136 1.136 0 0 0 0-1.598L3.959 18.536zm26.555-5.757L18.034.309a1.06 1.06 0 0 0-1.497 0l-1.454 1.454 12.443 12.443a1.097 1.097 0 0 1 0 1.55L16.553 26.73a1.05 1.05 0 0 0 0 1.48l1.464 1.465L30.504 17.19a3.11 3.11 0 0 0 0-4.405z"
        }
      ></path>

      <path
        fill={"currentColor"}
        d={
          "M20.187 14.211a1.09 1.09 0 0 1 0 1.54l-5.195 5.195a.907.907 0 0 1-1.288 0l-1.144-1.144-1.144-1.143a1.045 1.045 0 0 1 0-1.476l4.362-4.361-1.476-1.476c-.4-.4-1.058-.4-1.459 0L6.27 17.921l6.595 6.596a2.094 2.094 0 0 0 2.962 0l8.002-8.002a2.175 2.175 0 0 0 0-3.068l-10.22-10.22-1.497 1.497a.99.99 0 0 0 0 1.405l8.076 8.077v.005z"
        }
      ></path>
    </svg>
  );
}

export default Group2Icon;
/* prettier-ignore-end */
