import type { CollectionConfig } from 'payload'

const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: 'email',
  },
  auth: true,

  access: {
    read: ({ req }) => {
      // Users can read their own data; admins can read all
      if ((req.user as { role?: string })?.role === 'admin') return true
      return {
        id: {
          equals: req.user?.id,
        },
      }
    },
  },

  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'member',
      options: [
        {
          label: 'Admin',
          value: 'admin',
        },
        {
          label: 'Editor',
          value: 'editor', // can upload blogs, media, periodicals, circulars, stories.
        },
        {
          label: 'Member',
          value: 'member', // limited access
        },
      ],
    },
    {
      name: 'avatar',
      type: 'upload',
      relationTo: 'media',
      required: false,
    },
  ],
}

export default Users