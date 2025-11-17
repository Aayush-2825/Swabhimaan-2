// storage-adapter-import-placeholder
import { mongooseAdapter } from '@payloadcms/db-mongodb'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'
import {s3Storage} from '@payloadcms/storage-s3';
// import cloudStorage from '@payloadcms/plugin-cloud-storage';

import Users from './collections/Users'
import Media from './collections/Media'
import PressReleases from './collections/PressReleases'
import SwabhimaanStories from './collections/SwabhimaanStories'
import SocietyStories from './collections/SocietyStories'
import Blogs from './collections/Blogs'
import Circulars from './collections/Circulars'
import Periodicals from './collections/Periodicals'
import SocialHub from './collections/SocialHub'
import defaultLexical from './fields/defaultLexical'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [PressReleases,
  SwabhimaanStories,
  SocietyStories,
  Blogs,
  Circulars,
  Periodicals,
  SocialHub,
  Media,
  Users],
  editor: defaultLexical,
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: mongooseAdapter({
    url: process.env.DATABASE_URI || '',
  }),
  sharp,
  plugins: [
    s3Storage({
      collections: {
        media: true, // Apply storage to 'media' collection
      },
      bucket: process.env.S3_BUCKET || '',
      config: {
        credentials: {
          accessKeyId: process.env.S3_ACCESS_KEY_ID || '',
          secretAccessKey: process.env.S3_SECRET || '',
        },
        region: 'auto', // Cloudflare R2 uses 'auto' as the region
        endpoint: process.env.S3_ENDPOINT || '',
      },
    }),
  ],
})
