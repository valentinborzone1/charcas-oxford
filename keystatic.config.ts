import { config, fields, collection } from '@keystatic/core';

export default config({
  // On the computer: local files. On the published site: the GitHub repository.
  storage: import.meta.env.PROD
    ? { kind: 'github', repo: { owner: 'valentinborzone1', name: 'charcas-oxford' } }
    : { kind: 'local' },
  ui: { brand: { name: 'Charcas Oxford' } },

  collections: {
    products: collection({
      label: 'Menu products',
      slugField: 'name',
      path: 'src/content/products/*',
      format: 'json',
      columns: ['category', 'price'],
      schema: {
        name: fields.slug({ name: { label: 'Name' } }),
        category: fields.select({
          label: 'Category (decides which menu button it belongs to)',
          options: [
            { label: 'Alfajores', value: 'alfajores' },
            { label: 'Cakes', value: 'cakes' },
            { label: 'Pastries', value: 'pastries' },
          ],
          defaultValue: 'alfajores',
        }),
        order: fields.integer({
          label: 'Position in the menu (smaller numbers appear first)',
          defaultValue: 100,
        }),
        description: fields.text({ label: 'Description', multiline: true }),
        price: fields.number({
          label: 'Price (£)',
          validation: { isRequired: true, min: 0 },
        }),
        details: fields.text({
          label: 'Units and weight (e.g. 6 units · 0,80Kg (Each))',
        }),
        allergens: fields.text({
          label: 'Allergens',
          defaultValue: 'Contains gluten, milk and egg.',
        }),
        refrigeration: fields.select({
          label: 'Refrigeration',
          options: [
            { label: "Doesn't need refrigeration", value: 'no' },
            { label: 'Needs refrigeration', value: 'yes' },
            { label: 'Not specified', value: 'none' },
          ],
          defaultValue: 'no',
        }),
        optionsLabel: fields.text({
          label: 'Options title (e.g. Choose your coating). Leave empty if there are no options',
        }),
        options: fields.array(fields.text({ label: 'Option' }), {
          label: 'Options',
          itemLabel: (props) => props.value,
        }),
        extraLabel: fields.text({
          label: 'Optional extra (e.g. Add a layer of Dulce de Leche for £1). Leave empty if none',
        }),
        extraPrice: fields.number({
          label: 'Price of the optional extra (£)',
          defaultValue: 1,
        }),
        image: fields.image({
          label: 'Photo',
          directory: 'public/images/products',
          publicPath: '/images/products/',
        }),
      },
    }),

    markets: collection({
      label: 'Markets (Where calendar)',
      slugField: 'title',
      path: 'src/content/markets/*',
      format: 'json',
      columns: ['date', 'venue'],
      schema: {
        title: fields.slug({ name: { label: 'Name (e.g. Sat 5 Dec 2026)' } }),
        date: fields.date({ label: 'Date', validation: { isRequired: true } }),
        time: fields.text({ label: 'Time (e.g. 10:00–14:00)', validation: { isRequired: true } }),
        venue: fields.text({ label: 'Market name', validation: { isRequired: true } }),
        address: fields.text({ label: 'Address', validation: { isRequired: true } }),
      },
    }),

    posts: collection({
      label: 'Blog posts',
      slugField: 'title',
      path: 'src/content/posts/*/',
      format: { contentField: 'content' },
      entryLayout: 'content',
      columns: ['date'],
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        date: fields.date({ label: 'Date', validation: { isRequired: true } }),
        summary: fields.text({ label: 'Short summary (shown on the Blog page)', multiline: true }),
        image: fields.image({
          label: 'Cover photo (optional)',
          directory: 'public/images/posts',
          publicPath: '/images/posts/',
        }),
        content: fields.markdoc({
          label: 'Post',
          options: { image: { directory: 'public/images/posts', publicPath: '/images/posts/' } },
        }),
      },
    }),
  },
});