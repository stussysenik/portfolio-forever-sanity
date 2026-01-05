import { defineType, defineField } from 'sanity'

export default defineType({
        name: 'series',
        title: 'Series',
        type: 'document',
        icon: () => '📚',
        fields: [
                defineField({
                        name: 'title',
                        title: 'Series Title',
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
                        rows: 3,
                        description: 'Overview of what this series covers'
                }),
                defineField({
                        name: 'coverImage',
                        title: 'Cover Image',
                        type: 'image',
                        options: { hotspot: true }
                })
        ],
        preview: {
                select: {
                        title: 'title',
                        media: 'coverImage'
                }
        }
})
