# ---------- build stage ----------
FROM node:20-alpine AS build
WORKDIR /app

# 패키지 설치
COPY package*.json ./
# 필요 시: COPY yarn.lock ./
RUN npm ci --no-audit --no-fund
# yarn 사용 시: RUN yarn install --frozen-lockfile

# # 환경에 맞게, 주석을 바꿔가며 이미지 빌드할 것
# # [테스트용]
# ENV REACT_APP_BACKEND_URL=http://210.102.181.208:40007/backend
# # [운영용]
# # ENV REACT_APP_BACKEND_URL=https://app.example.com/backend

# 소스 복사 & 빌드
COPY . .

RUN npm run build

# ---------- runtime (nginx) stage ----------
FROM nginx:1.27-alpine

# 기본 conf 제거(이미지마다 기본 conf 경로가 다를 수 있어 안전하게 처리)
RUN rm -f /etc/nginx/conf.d/default.conf || true

# 커스텀 nginx 설정 복사
COPY nginx.conf /etc/nginx/conf.d/default.conf

# React 정적 파일 복사
COPY --from=build /app/dist /usr/share/nginx/html

# 권한(선택) - 읽기 전용 루트 파일시스템 고려 시 유용
# RUN chmod -R 755 /usr/share/nginx/html

EXPOSE 8010

# 헬스체크(선택)
HEALTHCHECK --interval=30s --timeout=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1/ || exit 1

CMD ["nginx", "-g", "daemon off;"]
