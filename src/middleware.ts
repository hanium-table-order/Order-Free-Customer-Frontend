import type { NextRequest } from 'next/server';

export function middleware(_req: NextRequest) {
  // 경로 보호/헤더 설정 등 향후 확장 지점
}

export const config = {
  matcher: [],
};
