"use client";

import { useCallback } from "react";
import type { MapPosition } from "@/types/map";

export default function useKakaoAddress() {
  const getAddressByPosition = useCallback((position: MapPosition) => {
    return new Promise<string>((resolve) => {
      if (!window.kakao?.maps?.services) {
        resolve("카카오맵 services 라이브러리가 아직 로드되지 않았습니다.");
        return;
      }

      const geocoder = new window.kakao.maps.services.Geocoder();

      const coords = new window.kakao.maps.LatLng(position.lat, position.lng);

      geocoder.coord2Address(
        coords.getLng(),
        coords.getLat(),
        function (result: any, status: any) {
          if (status !== window.kakao.maps.services.Status.OK || !result[0]) {
            resolve("주소를 찾을 수 없습니다.");
            return;
          }

          const roadAddress = result[0].road_address?.address_name;
          const jibunAddress = result[0].address?.address_name;

          resolve(roadAddress ?? jibunAddress ?? "주소 정보가 없습니다.");
        },
      );
    });
  }, []);

  return { getAddressByPosition };
}
