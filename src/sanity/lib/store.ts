import 'server-only';

import * as queryStore from '@sanity/react-loader';
import { draftMode } from 'next/headers';
import { connection } from 'next/server';

import { client } from '@/sanity/lib/client';
import { readToken } from '@/sanity/lib/token';

queryStore.setServerClient(client.withConfig({ token: readToken }));

/**
 * Published content comes from a public dataset and is fetched without the token, so an expired or
 * revoked token can never take the public site down. Only draft mode previews authenticate.
 */
export const loadQuery: typeof queryStore.loadQuery = async <T>(
  ...args: Parameters<typeof queryStore.loadQuery>
): Promise<queryStore.QueryResponseInitial<T>> => {
  const [query, params = {}, options = {}] = args;

  if ((await draftMode()).isEnabled) {
    return queryStore.loadQuery<T>(query, params, options);
  }

  // The client does not go through Next's fetch, so without this the pages would be prerendered
  // and editors' changes would not show until the next build.
  await connection();

  const data = await client.fetch<T>(query, params, { perspective: 'published', stega: false });
  return { data, sourceMap: undefined, perspective: 'published' };
};
