import { NextResponse } from "next/server";
import { getPayload } from "payload";
import configPromise from "@payload-config";
import { stakeholderSchema } from "@/lib/validations/forms";

export async function POST(req: Request) {
  try {
    const payload = await getPayload({ config: await configPromise });
    const body = await req.json();
    const data = stakeholderSchema.parse(body);

    const entry = await payload.create({
      collection: "stakeholders",
      data,
    });

    return NextResponse.json({ success: true, entry });
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (err: any) {
    console.error("Stakeholder Form Error:", err);
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
