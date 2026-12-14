import { type SchemaTypeDefinition } from 'sanity';
import { isValidUrl } from '@/sanity/lib/validations';

export const customRichTextBlock: SchemaTypeDefinition = {
  name: 'customRichTextBlock',
  type: 'array',
  of: [
    {
      type: 'block',
      marks: {
        annotations: [
          {
            name: 'link',
            type: 'object',
            title: 'URL',
            fields: [
              {
                name: 'url',
                title: 'http://example.com',
                type: 'url',
                validation: isValidUrl(['http', 'https', 'mailto', 'tel']),
              },
              {
                title: 'Open in new tab',
                name: 'blank',
                type: 'boolean',
              },
            ],
          },
        ],
      },
    },
  ],
};
