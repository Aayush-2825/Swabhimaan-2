import {
  lexicalEditor,
  LinkFeature,
  EXPERIMENTAL_TableFeature,
} from '@payloadcms/richtext-lexical'

export const defaultLexical = lexicalEditor({
  features: ({ defaultFeatures }) => [
    ...defaultFeatures,

    LinkFeature(),

    // Table feature: NO config, NO nodes, NO props
    EXPERIMENTAL_TableFeature(),
  ],
})
