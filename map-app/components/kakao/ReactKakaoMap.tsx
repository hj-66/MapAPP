"use client";

import { useEffect, useState } from "react";
import { Map, MapMarker } from "react-kakao-maps-sdk";

import useKakaoLoader from "@/hooks/useKakaoLoader";
import useKakaoAddress from "@/hooks/useKakaoAddress";
import AddressOverlay from "@/components/kakao/AddressOverlay";
import type { MapPosition } from "@/types/map";

declare global {
  interface Window {
    kakao: any;
  }
}

const DEFAULT_POSITION: MapPosition = {
  lat: 33.450701,
  lng: 126.570667,
};

export default function ReactKakaoMap() {
  const { loading, error, isMissingAppKey } = useKakaoLoader();
  const { getAddressByPosition } = useKakaoAddress();

  const [markerPosition, setMarkerPosition] =
    useState<MapPosition>(DEFAULT_POSITION);

  const [address, setAddress] = useState<string>("주소를 불러오는 중입니다.");

  useEffect(() => {
    if (loading) return;

    getAddressByPosition(DEFAULT_POSITION).then((resultAddress) => {
      setAddress(resultAddress);
    });
  }, [loading, getAddressByPosition]);

  const handleMapClick = async (_: any, mouseEvent: any) => {
    const latlng = mouseEvent.latLng;

    const clickedPosition: MapPosition = {
      lat: latlng.getLat(),
      lng: latlng.getLng(),
    };

    setMarkerPosition(clickedPosition);
    setAddress("주소를 불러오는 중입니다.");

    const resultAddress = await getAddressByPosition(clickedPosition);
    setAddress(resultAddress);
  };

  if (isMissingAppKey) {
    return <div>NEXT_PUBLIC_KAKAO_KEY가 설정되지 않았습니다.</div>;
  }

  if (error) {
    return <div>카카오맵을 불러오는 중 오류가 발생했습니다.</div>;
  }

  return (
    <div>
      <Map
        center={markerPosition}
        style={{ width: "1200px", height: "800px" }}
        level={3}
        isPanto={true}
        onClick={handleMapClick}
      >
        <AddressOverlay position={markerPosition} address={address} />

        <MapMarker position={markerPosition} />
      </Map>
    </div>
  );
}
