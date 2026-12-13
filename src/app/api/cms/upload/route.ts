import { createHash } from "crypto";
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import { requireAdminResponse } from "@/lib/cms/api-helpers";

const MAX_BYTES = 8 * 1024 * 1024;

export async function POST(request: Request) {
  const denied = await requireAdminResponse();
  if (denied) return denied;

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "Expected multipart form" }, { status: 400 });
  }

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Missing file field" }, { status: 400 });
  }

  if (file.size > MAX_BYTES) {
    return NextResponse.json({ error: "File too large (max 8MB)" }, { status: 400 });
  }

  const bytes = Buffer.from(await file.arrayBuffer());
  const ext = path.extname(file.name || "") || ".bin";
  const safeExt = ext.match(/^\.[a-zA-Z0-9]+$/) ? ext.toLowerCase() : ".bin";
  const hash = createHash("sha256").update(bytes).digest("hex").slice(0, 16);
  const filename = `${Date.now()}-${hash}${safeExt}`;

  try {
    const uploadDir = path.join(process.cwd(), "public", "uploads");
    await mkdir(uploadDir, { recursive: true });
    await writeFile(path.join(uploadDir, filename), bytes);
    return NextResponse.json({ url: `/uploads/${filename}` });
  } catch {
    const mime = file.type || "application/octet-stream";
    const dataUrl = `data:${mime};base64,${bytes.toString("base64")}`;
    return NextResponse.json({ url: dataUrl, fallback: true });
  }
}