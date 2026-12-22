import { Logger } from '@/lib/logger';
import { removeUpload } from '@/lib/remove-upload';
import { createClient } from '@/utils/supabase/server';
import { NextRequest, NextResponse } from 'next/server';

/**
 * DELETE /api/v1/video-collections/cover-image
 * Immediately removes cover image from a video collection and deletes the file
 * Expects: { videoCollectionId: string } in request body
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

    const { videoCollectionId, uploadId, fileUrl } = await req.json();

    if (!videoCollectionId) {
      return NextResponse.json(
        { error: 'Video collection ID is required' },
        { status: 400 }
      );
    }

    // Fetch current video collection to get cover image info
    const { data: videoCollection, error: fetchError } = await supabase
      .from('video_collections')
      .select('cover_image_url, cover_image_id')
      .eq('id', videoCollectionId)
      .single();

    if (fetchError || !videoCollection) {
      Logger.error('Error fetching video collection:', fetchError);
      return NextResponse.json({ error: 'Video collection not found' }, { status: 404 });
    }

    // Use the values from the request (current form state) OR from the database
    const cover_image_url = fileUrl || videoCollection.cover_image_url;
    const cover_image_id = uploadId || videoCollection.cover_image_id;

    // Update video collection to remove cover image references
    const { error: updateError } = await supabase
      .from('video_collections')
      .update({
        cover_image_url: null,
        cover_image_id: null,
        modified_at: new Date().toISOString(),
      })
      .eq('id', videoCollectionId);

    if (updateError) {
      Logger.error('Error updating video collection:', updateError);
      return NextResponse.json(
        { error: 'Failed to update video collection' },
        { status: 500 }
      );
    }

    Logger.info(
      '[DELETE /api/v1/video-collections/cover-image] Collection updated successfully'
    );

    // Delete the upload file if it exists
    if (cover_image_id && cover_image_url) {
      try {
        Logger.info('[DELETE /api/v1/video-collections/cover-image] Deleting upload:', {
          uploadId: cover_image_id,
          fileUrl: cover_image_url,
        });

        const { error: removeError } = await removeUpload(cover_image_id);

        if (removeError) {
          Logger.error('Failed to delete cover image upload:', removeError);
          // Continue anyway - video collection is already updated
        } else {
          Logger.info(
            '[DELETE /api/v1/video-collections/cover-image] Upload deleted successfully'
          );
        }
      } catch (uploadError) {
        Logger.error('Error deleting cover image:', uploadError);
        // Continue anyway - video collection is already updated
      }
    }

    return NextResponse.json(
      { success: true, message: 'Cover image removed successfully' },
      { status: 200 }
    );
  } catch (error) {
    Logger.error('Error in DELETE /api/v1/video-collections/cover-image:', error);
    return NextResponse.json({ error: 'Something went wrong.' }, { status: 500 });
  }
}
