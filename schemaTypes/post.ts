import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'post',
  title: 'Post',
  type: 'document',
  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'meta', title: 'Metadata' },
    { name: 'organization', title: 'Organization' },
    { name: 'changelog', title: 'Changelog' }
  ],
  fields: [
    // === CONTENT GROUP ===
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      group: 'content',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      group: 'content',
      options: { source: 'title', maxLength: 96 },
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'excerpt',
      title: 'Excerpt',
      type: 'text',
      group: 'content',
      rows: 3,
      description: 'Brief summary for previews (1-2 sentences)'
    }),
    defineField({
      name: 'image',
      title: 'Cover Image',
      type: 'image',
      group: 'content',
      options: { hotspot: true }
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'array',
      group: 'content',
      of: [
        // Standard blocks
        {
          type: 'block',
          marks: {
            annotations: [
              // Inline footnote annotation
              {
                name: 'footnote',
                type: 'object',
                title: 'Footnote',
                icon: () => '📝',
                fields: [
                  {
                    name: 'note',
                    type: 'text',
                    title: 'Footnote Text',
                    rows: 3
                  }
                ]
              }
            ]
          }
        },
        // Images with captions
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            {
              name: 'caption',
              type: 'string',
              title: 'Caption'
            },
            {
              name: 'alt',
              type: 'string',
              title: 'Alt Text',
              description: 'Important for accessibility'
            }
          ]
        },
        // Code blocks with syntax highlighting
        {
          type: 'code',
          options: {
            language: 'typescript',
            languageAlternatives: [
              { title: 'Zig', value: 'zig' },
              { title: 'WGSL', value: 'wgsl' },
              { title: 'GLSL', value: 'glsl' },
              { title: 'TypeScript', value: 'typescript' },
              { title: 'JavaScript', value: 'javascript' },
              { title: 'Rust', value: 'rust' },
              { title: 'C', value: 'c' },
              { title: 'C++', value: 'cpp' },
              { title: 'Python', value: 'python' },
              { title: 'Bash', value: 'bash' },
              { title: 'JSON', value: 'json' },
              { title: 'YAML', value: 'yaml' },
              { title: 'Mermaid', value: 'mermaid' }
            ],
            withFilename: true
          }
        },
        // Data tables
        {
          type: 'table'
        },
        // Callout blocks (note, warning, tip, danger)
        {
          type: 'object',
          name: 'callout',
          title: 'Callout',
          icon: () => '💡',
          fields: [
            {
              name: 'type',
              title: 'Type',
              type: 'string',
              options: {
                list: [
                  { title: '📝 Note', value: 'note' },
                  { title: '⚠️ Warning', value: 'warning' },
                  { title: '💡 Tip', value: 'tip' },
                  { title: '🚨 Danger', value: 'danger' },
                  { title: 'ℹ️ Info', value: 'info' }
                ]
              },
              initialValue: 'note'
            },
            {
              name: 'content',
              title: 'Content',
              type: 'array',
              of: [{ type: 'block' }]
            }
          ],
          preview: {
            select: { type: 'type' },
            prepare({ type }: { type?: string }) {
              const icons: Record<string, string> = {
                note: '📝',
                warning: '⚠️',
                tip: '💡',
                danger: '🚨',
                info: 'ℹ️'
              }
              return { title: `${icons[type || ''] || '📝'} ${type?.toUpperCase() || 'Callout'}` }
            }
          }
        },
        // Math/LaTeX block (custom, rendered on frontend)
        {
          type: 'object',
          name: 'mathBlock',
          title: 'Math Equation',
          icon: () => '📐',
          fields: [
            {
              name: 'latex',
              title: 'LaTeX Expression',
              type: 'text',
              rows: 3,
              description: 'Enter LaTeX math syntax, e.g., E = mc^2 or \\frac{a}{b}'
            },
            {
              name: 'display',
              title: 'Display Mode',
              type: 'boolean',
              description: 'If true, renders as block equation. If false, inline.',
              initialValue: true
            }
          ],
          preview: {
            select: { latex: 'latex' },
            prepare({ latex }: { latex?: string }) {
              return {
                title: '📐 Math: ' + (latex?.substring(0, 40) || 'Empty') + (latex && latex.length > 40 ? '...' : '')
              }
            }
          }
        },
        // Terminal output (styled differently from code)
        {
          type: 'object',
          name: 'terminalOutput',
          title: 'Terminal Output',
          icon: () => '💻',
          fields: [
            {
              name: 'content',
              title: 'Terminal Content',
              type: 'text',
              rows: 10,
              description: 'CLI output to display'
            },
            {
              name: 'prompt',
              title: 'Prompt Symbol',
              type: 'string',
              initialValue: '$',
              description: 'e.g., $, >, #, or custom'
            }
          ],
          preview: {
            select: { content: 'content' },
            prepare({ content }: { content?: string }) {
              return {
                title: '💻 Terminal: ' + (content?.substring(0, 30) || 'Empty') + '...'
              }
            }
          }
        }
      ]
    }),

    // === META GROUP ===
    defineField({
      name: 'publishedAt',
      title: 'Published At',
      type: 'datetime',
      group: 'meta',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'difficulty',
      title: 'Difficulty Level',
      type: 'string',
      group: 'meta',
      options: {
        list: [
          { title: '🟢 Beginner', value: 'beginner' },
          { title: '🟡 Intermediate', value: 'intermediate' },
          { title: '🟠 Advanced', value: 'advanced' },
          { title: '🔴 Expert', value: 'expert' }
        ],
        layout: 'radio'
      },
      initialValue: 'intermediate'
    }),
    defineField({
      name: 'readingTime',
      title: 'Reading Time (minutes)',
      type: 'number',
      group: 'meta',
      description: 'Estimated reading time. Leave empty to auto-calculate on frontend.',
      validation: Rule => Rule.min(1).max(120)
    }),
    defineField({
      name: 'tags',
      title: 'Tags',
      type: 'array',
      group: 'meta',
      of: [{ type: 'string' }],
      options: { layout: 'tags' }
    }),

    // === ORGANIZATION GROUP ===
    defineField({
      name: 'category',
      title: 'Category',
      type: 'reference',
      group: 'organization',
      to: [{ type: 'category' }]
    }),
    defineField({
      name: 'series',
      title: 'Series',
      type: 'reference',
      group: 'organization',
      to: [{ type: 'series' }],
      description: 'Is this part of a multi-part series?'
    }),
    defineField({
      name: 'seriesOrder',
      title: 'Series Order',
      type: 'number',
      group: 'organization',
      description: 'Position in the series (1, 2, 3...)',
      hidden: ({ document }) => !document?.series
    }),
    defineField({
      name: 'prerequisites',
      title: 'Prerequisites',
      type: 'array',
      group: 'organization',
      of: [{ type: 'reference', to: [{ type: 'post' }] }],
      description: 'Posts readers should read before this one'
    }),
    defineField({
      name: 'relatedPosts',
      title: 'Related Posts',
      type: 'array',
      group: 'organization',
      of: [{ type: 'reference', to: [{ type: 'post' }] }],
      description: 'Link to related posts for bidirectional navigation'
    }),

    // === CHANGELOG GROUP ===
    defineField({
      name: 'changelog',
      title: 'Changelog',
      type: 'array',
      group: 'changelog',
      description: 'Track updates and corrections to this post',
      of: [
        {
          type: 'object',
          name: 'changelogEntry',
          fields: [
            {
              name: 'date',
              title: 'Date',
              type: 'date',
              validation: Rule => Rule.required()
            },
            {
              name: 'description',
              title: 'What Changed',
              type: 'string',
              validation: Rule => Rule.required()
            }
          ],
          preview: {
            select: { date: 'date', description: 'description' },
            prepare({ date, description }: { date?: string; description?: string }) {
              return {
                title: description || 'Update',
                subtitle: date
              }
            }
          }
        }
      ]
    })
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'publishedAt',
      media: 'image',
      difficulty: 'difficulty'
    },
    prepare({ title, subtitle, media, difficulty }) {
      const icons: Record<string, string> = {
        beginner: '🟢',
        intermediate: '🟡',
        advanced: '🟠',
        expert: '🔴'
      }
      return {
        title: `${icons[difficulty] || ''} ${title}`,
        subtitle: subtitle ? new Date(subtitle).toLocaleDateString() : 'No date',
        media
      }
    }
  }
})
