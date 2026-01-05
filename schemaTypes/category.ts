import { defineType, defineField } from 'sanity'

export default defineType({
        name: 'category',
        title: 'Category',
        type: 'document',
        icon: () => '🏷️',
        fields: [
                defineField({
                        name: 'title',
                        title: 'Category Name',
                        type: 'string',
                        validation: Rule => Rule.required()
                }),
                defineField({
                        name: 'slug',
                        title: 'Slug',
                        type: 'slug',
                        options: { source: 'title', maxLength: 96 },
                        validation: Rule => Rule.required()
                }),
                defineField({
                        name: 'description',
                        title: 'Description',
                        type: 'text',
                        rows: 2
                }),
                defineField({
                        name: 'color',
                        title: 'Color',
                        type: 'string',
                        description: 'Hex color for visual distinction (e.g., #3B82F6)',
                        validation: Rule => Rule.regex(/^#[0-9A-Fa-f]{6}$/).error('Must be a valid hex color')
                })
        ],
        preview: {
                select: {
                        title: 'title',
                        color: 'color'
                },
                prepare({ title, color }) {
                        return {
                                title,
                                subtitle: color || 'No color set'
                        }
                }
        }
})
