import { Logger } from '@/lib/logger';
import { removeUpload } from '@/lib/remove-upload';
import { createClient } from '@/utils/supabase/server';
import { NextRequest, NextResponse } from 'next/server';

/**
 * GET /api/v1/uploads
 * Fetches all uploads for the authenticated user
 */
export async function GET() {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
    }

    const { data: uploads, error } = await supabase
      .from('uploads')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      Logger.error('Error fetching uploads:', error);
      return NextResponse.json({ error: 'Something went wrong.' }, { status: 500 });
    }

    return NextResponse.json({ data: uploads || [] }, { status: 200 });
  } catch (error) {
    Logger.error('Error in GET /api/v1/uploads:', error);
    return NextResponse.json({ error: 'Something went wrong.' }, { status: 500 });
  }
}

/**
 * DELETE /api/v1/uploads
 * Deletes an upload and its file (authenticated users only)
 */
export async function DELETE(req: NextRequest) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
    }

    const { uploadId } = await req.json();

    if (!uploadId) {
      return NextResponse.json({ error: 'Upload ID is required' }, { status: 400 });
    }

    const { error, status } = await removeUpload(uploadId);
    if (error) {
      return NextResponse.json({ error }, { status });
    }

    return NextResponse.json(
      { message: 'Upload deleted successfully from both UploadThing and database' },
      { status: 200 }
    );
  } catch (error) {
    Logger.error('Unexpected error in DELETE /api/v1/uploads:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
