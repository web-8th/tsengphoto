import { NextRequest, NextResponse } from 'next/server';
import { Logger } from '@/lib/logger';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const imageUrl = searchParams.get('url');

    if (!imageUrl) {
      return NextResponse.json({ error: 'URL parameter required' }, { status: 400 });
    }

    // Only allow Google Drive URLs. Compare the parsed host: a substring check also
    // matches https://evil.example/?googleusercontent.com
    const url = URL.canParse(imageUrl) ? new URL(imageUrl) : null;
    if (url?.protocol !== 'https:' || url.host !== 'lh3.googleusercontent.com') {
      return NextResponse.json({ error: 'Invalid URL' }, { status: 400 });
    }

    // Fetch the image from Google Drive
    const response = await fetch(url, {
      redirect: 'error',
      headers: {
        'User-Agent': 'Mozilla/5.0',
      },
    });

    if (!response.ok) {
      Logger.error('Failed to fetch image:', response.statusText);
      return NextResponse.json(
        { error: 'Failed to fetch image' },
        { status: response.status }
      );
    }

    // Never serve HTML or SVG from our own origin: both can run scripts
    const contentType = response.headers.get('content-type') || 'image/jpeg';
    if (!contentType.startsWith('image/') || contentType.startsWith('image/svg')) {
      return NextResponse.json({ error: 'Invalid URL' }, { status: 400 });
    }

    const imageBuffer = await response.arrayBuffer();

    // Return the image with proper headers.
    // s-maxage lets Vercel's CDN cache it, so repeats don't re-run this function (FOT)
    return new NextResponse(imageBuffer, {
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=31536000, s-maxage=31536000, immutable',
      },
    });
  } catch (error) {
    Logger.error('Error proxying image:', error);
    return NextResponse.json({ error: 'Something went wrong.' }, { status: 500 });
  }
}
