import { Logger } from '@/lib/logger';
import { createAdminClient } from '@/utils/supabase/admin';
import { UTApi } from 'uploadthing/server';

/**
 * Deletes a file from UploadThing and its `uploads` row. Server only, and it bypasses
 * RLS: the caller must check that the user is signed in first.
 */
export async function removeUpload(
  uploadId: string
): Promise<{ error?: string; status: number }> {
  const supabase = createAdminClient();
  const { data: upload, error: fetchError } = await supabase
    .from('uploads')
    .select('file_key, file_url')
    .eq('id', uploadId)
    .single();

  if (fetchError || !upload) {
    Logger.error('Error fetching upload:', fetchError);
    return { error: 'Upload not found', status: 404 };
  }

  // Old records have no file_key: take it from the stored URL
  const fileKey = upload.file_key || upload.file_url?.split('/f/')[1];
  if (!fileKey) {
    return { error: 'Could not determine file key', status: 400 };
  }

  try {
    await new UTApi().deleteFiles(fileKey);
  } catch (error) {
    Logger.error('Error deleting from UploadThing:', error);
    return { error: 'Failed to delete file from UploadThing', status: 500 };
  }

  const { error: dbError } = await supabase.from('uploads').delete().eq('id', uploadId);
  if (dbError) {
    Logger.error('Error deleting from database:', dbError);
    return { error: 'Failed to delete from database', status: 500 };
  }

  return { status: 200 };
}
