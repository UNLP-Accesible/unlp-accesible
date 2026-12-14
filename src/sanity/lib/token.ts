/// <reference types="react/experimental" />
import 'server-only';

import { experimental_taintUniqueValue } from 'react';

export const readToken = process.env.SANITY_API_READ_TOKEN || '';

if (readToken) {
  experimental_taintUniqueValue?.('No se debe enviar el token de Sanity al cliente.', process, readToken);
}
