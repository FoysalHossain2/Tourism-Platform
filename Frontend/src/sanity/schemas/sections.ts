import { defineField, defineType } from 'sanity';

const iconField = defineField({
  name: 'icon',
  type: 'string',
  options: { list: ['boat', 'jetski', 'camping', 'sailing', 'shield'] },
  initialValue: 'boat',
});

export const featureItem = defineType({
  name: 'featureItem',
  title: 'Feature',
  type: 'object',
  fields: [
    iconField,
    defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'description', type: 'text', rows: 2 }),
    defineField({ name: 'highlighted', title: 'Highlight (orange circle)', type: 'boolean', initialValue: false }),
  ],
});

export const destinationItem = defineType({
  name: 'destinationItem',
  title: 'Destination',
  type: 'object',
  fields: [
    defineField({ name: 'image', type: 'image', options: { hotspot: true }, validation: (r) => r.required() }),
    defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'tours', title: 'Number of tours', type: 'number' }),
    defineField({ name: 'href', title: 'Link', type: 'string' }),
  ],
  preview: { select: { title: 'title', media: 'image' } },
});

export const about = defineType({
  name: 'about',
  title: 'About Section',
  type: 'document',
  fields: [
    defineField({ name: 'eyebrow', type: 'string' }),
    defineField({ name: 'heading', type: 'text', rows: 2 }),
    defineField({ name: 'description', type: 'text', rows: 3 }),
    defineField({ name: 'features', type: 'array', of: [{ type: 'featureItem' }] }),
    defineField({ name: 'buttonLabel', type: 'string' }),
    defineField({ name: 'buttonHref', type: 'string' }),
    defineField({ name: 'imageOne', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'imageTwo', type: 'image', options: { hotspot: true } }),
  ],
});

export const features = defineType({
  name: 'features',
  title: 'Features Section',
  type: 'document',
  fields: [defineField({ name: 'items', type: 'array', of: [{ type: 'featureItem' }], validation: (r) => r.max(4) })],
});

export const gallery = defineType({
  name: 'gallery',
  title: 'Destination Gallery',
  type: 'document',
  fields: [
    defineField({ name: 'topRow', title: 'Top row (scrolls left)', type: 'array', of: [{ type: 'destinationItem' }] }),
    defineField({ name: 'bottomRow', title: 'Bottom row (scrolls right)', type: 'array', of: [{ type: 'destinationItem' }] }),
  ],
});
