import type { CollectionConfig } from 'payload'
import { publicContent } from '../access'
import { checkUniqueSlug } from '../lib/modelIntegrity'
import { slug } from './fields'

// Facilities a study room can have, such as Wi-Fi or a whiteboard.
export const Equipment: CollectionConfig = {
  slug: 'equipment',
  labels: { singular: 'Equipment', plural: 'Equipment' },
  admin: { useAsTitle: 'name' },
  access: publicContent,
  hooks: { beforeChange: [checkUniqueSlug] },
  fields: [
    { name: 'name', type: 'text', required: true },
    slug,
    { name: 'description', type: 'textarea' },
    {
    name: 'rooms',
    type: 'join',
    collection: 'clinics',
    on: 'equipment',
    },
  ],
}