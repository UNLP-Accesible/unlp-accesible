import { type SchemaTypeDefinition } from 'sanity';

export const imageSection: SchemaTypeDefinition = {
  name: 'imageSection',
  title: 'Image Section',
  type: 'object',
  fields: [
    {
      name: 'contentColor',
      title: 'Content Color',
      type: 'color',
    },
    {
      name: 'contentBackgroundColor',
      title: 'Content Background Color',
      type: 'color',
    },
    {
      name: 'image',
      title: 'Image',
      type: 'image',
      validation: (rule) => rule.required(),
      fields: [
        {
          name: 'alt',
          title: 'Texto alternativo',
          description: 'Describe la imagen para quienes usan lectores de pantalla. Dejar vacío si es decorativa.',
          type: 'string',
        },
      ],
    },
    {
      name: 'contentWidth',
      title: 'Should Have Content Width',
      type: 'boolean',
    },
  ],
};
