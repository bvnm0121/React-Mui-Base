const getEnv = (key: string, fallback?: string): string => {
  const value = process.env[key];
  console.log(`환경변수 ${key}:`, value);
  if (!value) {
    if (fallback !== undefined) {
      console.warn(`환경변수 ${key}가 정의되지 않았습니다. fallback 사용: ${fallback}`);
      return fallback;
    }
    throw new Error(`환경변수 ${key}가 정의되지 않았습니다.`);
  }
  return value;
};

export const Config = {
  BACKEND_URL: getEnv("REACT_APP_BACKEND_URL"),
};