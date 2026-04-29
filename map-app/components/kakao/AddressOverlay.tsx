"use client";

import { CustomOverlayMap } from "react-kakao-maps-sdk";
import type { MapPosition } from "@/types/map";

type AddressOverlayProps = {
  position: MapPosition;
  address: string;
};

export default function AddressOverlay({
  position,
  address,
}: AddressOverlayProps) {
  return (
    <CustomOverlayMap position={position}>
      <div
        style={{
          position: "absolute",
          top: -75,
          left: -140,
          width: "300px",
          padding: "8px 10px",
          textAlign: "center",
          color: "black",
          background: "white",
          borderRadius: "10px",
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.25)",
          fontSize: "14px",
          lineHeight: "1.4",
        }}
      >
        {address}
      </div>
    </CustomOverlayMap>
  );
}
