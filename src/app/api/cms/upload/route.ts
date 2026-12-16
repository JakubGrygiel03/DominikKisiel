import { createHash } from "crypto";
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import { requireAdminResponse } from "@/lib/cms/api-helpers";
import { isSupabaseConfigured } from "@/lib/cms/env";

const MAX_BYTES = 8 * 1024 * 1024;

const ALLOWED: Record<string, string[]> = {
  ".jpg": ["image/jpeg"],
  ".jpeg": ["image/jpeg"],
  ".png": ["image/png"],
  ".webp": ["image/webp"],
  ".pdf": ["application/pdf"],
  ".zip": ["application/zip", "application/x-zip-compressed"],
};

function matchesMagicBytes(ext: string, bytes: Buffer): boolean {
  if (bytes.length < 4) return false;

  switch (ext) {
    case ".jpg":
    case ".jpeg":
      return bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
    case ".png":
      return (
        bytes[0] === 0x89 &&
        bytes[1] === 0x50 &&
        bytes[2] === 0x4e &&
        bytes[3] === 0x47
      );
    case ".webp":
      // RIFF....WEBP
      return (
        bytes.length >= 12 &&
        bytes[0] === 0x52 &&
        bytes[1] === 0x49 &&
        bytes[2] === 0x46 &&
        bytes[3] === 0x46 &&
        bytes[8] === 0x57 &&
        bytes[9] === 0x45 &&
        bytes[10] === 0x42 &&
        bytes[11] === 0x50
      );
    case ".pdf": {
      // %PDF-
      const head = bytes.subarray(0, 5).toString("ascii");
      return head === "%PDF-";
    }
    case ".zip":
      // PK\x03\x04 (local file) or PK\x05\x06 (empty archive)
      return (
        bytes[0] === 0x50 &&
        bytes[1] === 0x4b &&
        ((bytes[2] === 0x03 && bytes[3] === 0x04) ||
          (bytes[2] === 0x05 && bytes[3] === 0x06))
      );
    default:
      return false;
  }
}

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

  const ext = path.extname(file.name || "").toLowerCase();
  const allowedMimes = ALLOWED[ext];
  if (!allowedMimes) {
    return NextResponse.json(
      { error: "Niedozwolony typ pliku. Dozwolone: jpg, jpeg, png, webp, pdf, zip." },
      { status: 400 },
    );
  }

  const mime = (file.type || "").toLowerCase();
  if (mime && !allowedMimes.includes(mime)) {
    return NextResponse.json(
      { error: `Niedozwolony MIME (${mime || "brak"}). Oczekiwano: ${allowedMimes.join(", ")}.` },
      { status: 400 },
    );
  }

  const bytes = Buffer.from(await file.arrayBuffer());
  if (!matchesMagicBytes(ext, bytes)) {
    return NextResponse.json(
      {
        error:
          "Zawartość pliku nie zgadza się z rozszerzeniem (weryfikacja magic bytes).",
      },
      { status: 400 },
    );
  }

  const hash = createHash("sha256").update(bytes).digest("hex").slice(0, 16);
  const filename = `${Date.now()}-${hash}${ext}`;
  const contentType = mime || allowedMimes[0];

  if (isSupabaseConfigured()) {
    try {
      const { createClient } = await import("@/lib/supabase/server");
      const supabase = await createClient();
      const storagePath = `uploads/${filename}`;
      const { error } = await supabase.storage.from("media").upload(storagePath, bytes, {
        contentType,
        upsert: false,
      });
      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }
      const { data } = supabase.storage.from("media").getPublicUrl(storagePath);
      return NextResponse.json({ url: data.publicUrl });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Upload failed";
      return NextResponse.json({ error: message }, { status: 500 });
    }
  }

  try {
    const uploadDir = path.join(process.cwd(), "public", "uploads");
    await mkdir(uploadDir, { recursive: true });
    await writeFile(path.join(uploadDir, filename), bytes);
    return NextResponse.json({ url: `/uploads/${filename}` });
  } catch {
    const dataUrl = `data:${contentType};base64,${bytes.toString("base64")}`;
    return NextResponse.json({ url: dataUrl, fallback: true });
  }
}
