import { getPayload } from 'payload'
import config from '@payload-config'

export const payload = await getPayload({ config })

export async function getPayloadData(endpoint: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_PAYLOAD_URL}/api/${endpoint}`, {
    next: { revalidate: 10 }, // ISR
  });

  if (!res.ok) {
    throw new Error("Failed to fetch from Payload");
  }

  return res.json();
}