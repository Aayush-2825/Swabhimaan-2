import {
  lexicalEditor,
  LinkFeature,
  EXPERIMENTAL_TableFeature,
} from '@payloadcms/richtext-lexical'

const defaultLexical = lexicalEditor({
  features: ({ defaultFeatures }) => [
    ...defaultFeatures,

    LinkFeature(),

    // Table feature: NO config, NO nodes, NO props
    EXPERIMENTAL_TableFeature(),
  ],
})

export default defaultLexical;