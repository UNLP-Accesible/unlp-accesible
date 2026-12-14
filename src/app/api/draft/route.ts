/**
 * This file is used to allow Presentation to set the app in Draft Mode, which will load Visual Editing
 * and query draft content and preview the content as it will appear once everything is published
 */

import { validatePreviewUrl } from '@sanity/preview-url-secret';
import { draftMode } from 'next/headers';
import { redirect } from 'next/navigation';

import { client } from '@/sanity/lib/client';
import { readToken } from '@/sanity/lib/token';

const clientWithToken = client.withConfig({ token: readToken });

export async function GET(request: Request) {
  // Without a token the preview secret cannot be checked, so draft mode stays off.
  if (!readToken) {
    return new Response('Invalid secret', { status: 401 });
  }

  const { isValid, redirectTo = '/' } = await validatePreviewUrl(clientWithToken, request.url);
  if (!isValid) {
    return new Response('Invalid secret', { status: 401 });
  }

  const isDraftMode = await draftMode();

  await isDraftMode.enable();

  redirect(redirectTo);
}
