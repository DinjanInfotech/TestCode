import { JSONContent } from '@tiptap/core';

export interface Template {
  id: string;
  name: string;
  content: JSONContent;
}

export const templates: Template[] = [
  {
    id: 'meeting-notes',
    name: 'Meeting Notes',
    content: {
      type: 'doc',
      content: [
        {
          type: 'heading',
          attrs: { level: 1 },
          content: [{ type: 'text', text: 'Meeting Notes' }],
        },
        {
          type: 'paragraph',
          content: [{ type: 'text', text: 'Date: ' }],
        },
        {
          type: 'paragraph',
          content: [{ type: 'text', text: 'Attendees: ' }],
        },
        {
          type: 'heading',
          attrs: { level: 2 },
          content: [{ type: 'text', text: 'Agenda' }],
        },
        {
          type: 'bulletList',
          content: [
            {
              type: 'listItem',
              content: [
                {
                  type: 'paragraph',
                  content: [{ type: 'text', text: 'Item 1' }],
                },
              ],
            },
          ],
        },
      ],
    },
  },
  {
    id: 'project-plan',
    name: 'Project Plan',
    content: {
      type: 'doc',
      content: [
        {
          type: 'heading',
          attrs: { level: 1 },
          content: [{ type: 'text', text: 'Project Plan' }],
        },
        {
          type: 'paragraph',
          content: [{ type: 'text', text: 'Project Name: ' }],
        },
        {
          type: 'heading',
          attrs: { level: 2 },
          content: [{ type: 'text', text: 'Objectives' }],
        },
        {
          type: 'orderedList',
          content: [
            {
              type: 'listItem',
              content: [
                {
                  type: 'paragraph',
                  content: [{ type: 'text', text: 'Objective 1' }],
                },
              ],
            },
          ],
        },
      ],
    },
  },
  {
    id: 'article',
    name: 'Article Template',
    content: {
      type: 'doc',
      content: [
        {
          type: 'heading',
          attrs: { level: 1 },
          content: [{ type: 'text', text: 'Article Title' }],
        },
        {
          type: 'paragraph',
          content: [
            {
              type: 'text',
              text: 'Write your introduction here. This is a great place to hook your readers.',
            },
          ],
        },
        {
          type: 'heading',
          attrs: { level: 2 },
          content: [{ type: 'text', text: 'Section 1' }],
        },
        {
          type: 'paragraph',
          content: [{ type: 'text', text: 'Your content goes here...' }],
        },
      ],
    },
  },
];
