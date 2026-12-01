import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'hero',
  title: 'Hero',
  type: 'document',
  fields: [
    defineField({ name: 'heading', type: 'text', rows: 2 }),
    defineField({ name: 'subheading', type: 'string' }),
    defineField({ name: 'background', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'stripImage', title: 'Pill image', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'destinationPlaceholder', type: 'string' }),
    defineField({ name: 'datePlaceholder', type: 'string' }),
    defineField({ name: 'awardText', type: 'text', rows: 2 }),
    defineField({ name: 'ratingLabel', type: 'string' }),
    defineField({ name: 'rating', type: 'number', validation: (r) => r.min(0).max(5) }),
    defineField({ name: 'mealLabel', type: 'string' }),
    defineField({ name: 'mealValue', type: 'string' }),
    defineField({ name: 'callLabel', type: 'string' }),
    defineField({ name: 'callValue', type: 'string' }),
  ],
});
