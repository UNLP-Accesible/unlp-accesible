import { type SchemaTypeDefinition } from 'sanity';

export const formSection: SchemaTypeDefinition = {
  name: 'formSection',
  title: 'Form Section',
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
      name: 'formId',
      title: 'Form ID',
      type: 'string',
    },
    {
      name: 'submitButtonText',
      title: 'Submit Button Text',
      type: 'string',
    },
    {
      name: 'url',
      title: 'URL',
      type: 'url',
      description: 'Ruta del sitio o dirección https de un proveedor autorizado por el equipo técnico.',
      validation: (rule) => rule.uri({ scheme: ['https'], allowRelative: true }),
    },
    {
      name: 'method',
      title: 'HTTP Method',
      type: 'string',
      options: {
        list: [
          { title: 'GET', value: 'GET' },
          { title: 'POST', value: 'POST' },
        ],
      },
    },
    {
      name: 'inputs',
      title: 'Inputs',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'label',
              title: 'Label',
              type: 'string',
            },
            {
              name: 'type',
              title: 'Type',
              type: 'string',
              options: {
                list: [
                  { title: 'Text', value: 'text' },
                  { title: 'Email', value: 'email' },
                  { title: 'Number', value: 'number' },
                  { title: 'Date', value: 'date' },
                ],
              },
            },
            {
              name: 'name',
              title: 'Name',
              type: 'string',
            },
          ],
        },
      ],
    },
  ],
};
