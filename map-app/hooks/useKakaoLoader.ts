"use client";

import { useKakaoLoader as useKakaoLoaderOrigin } from "react-kakao-maps-sdk";

export default function useKakaoLoader() {
  const appkey = process.env.NEXT_PUBLIC_KAKAO_KEY;

  const [loading, error] = useKakaoLoaderOrigin({
    appkey: appkey ?? "",
    libraries: ["services"],
  });

  return {
    loading,
    error,
    isMissingAppKey: !appkey,
  };
}
