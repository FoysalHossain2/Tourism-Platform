import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({ name: 'logoText', type: 'string', initialValue: 'Turie' }),
    defineField({ name: 'phone', type: 'string' }),
    defineField({ name: 'email', type: 'string' }),
    defineField({ name: 'promo', title: 'Promo text', type: 'string' }),
    defineField({ name: 'languages', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'currencies', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'ctaLabel', title: 'CTA label', type: 'string' }),
    defineField({ name: 'ctaHref', title: 'CTA link', type: 'string' }),
    defineField({
      name: 'navItems',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'navItem',
          fields: [
            { name: 'label', type: 'string', validation: (r) => r.required() },
            { name: 'href', type: 'string' },
            {
              name: 'children',
              type: 'array',
              of: [
                {
                  type: 'object',
                  name: 'child',
                  fields: [
                    { name: 'label', type: 'string' },
                    { name: 'href', type: 'string' },
                  ],
                },
              ],
            },
          ],
        },
      ],
    }),
  ],
});
