import { NextResponse } from 'next/server';
import packageJson from '@/package.json';

export function GET() {
  return NextResponse.json(
    {
      ok: true,
      service: 'jirankurian-website',
      version: packageJson.version,
    },
    {
      headers: {
        'Cache-Control': 'no-store',
      },
    },
  );
}
