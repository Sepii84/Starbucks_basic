import { randomUUID } from "crypto";
import { requireAdmin } from "@/lib/auth/requireAdmin";

const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = new Map([
  ["image/jpeg", "jpg"],
  ["image/png", "png"],
  ["image/webp", "webp"],
]);

function getSupabaseConfig() {
  const supabaseUrl = process.env.SUPABASE_URL?.replace(/\/$/, "");
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const bucket = process.env.SUPABASE_STORAGE_BUCKET || "menu-images";

  if (!supabaseUrl || !serviceRoleKey) {
    return null;
  }

  return { supabaseUrl, serviceRoleKey, bucket };
}

export async function POST(request: Request) {
  const auth = await requireAdmin(request);

  if (auth.response) {
    return auth.response;
  }

  const config = getSupabaseConfig();

  if (!config) {
    return Response.json(
      {
        success: false,
        error: "Supabase Storage is not configured on the server.",
      },
      { status: 500 },
    );
  }

  let formData: FormData;

  try {
    formData = await request.formData();
  } catch {
    return Response.json({ success: false, error: "Invalid upload body." }, { status: 400 });
  }

  const file = formData.get("image");

  if (!(file instanceof File)) {
    return Response.json({ success: false, error: "Image file is required." }, { status: 400 });
  }

  const extension = ALLOWED_IMAGE_TYPES.get(file.type);

  if (!extension) {
    return Response.json(
      { success: false, error: "Only JPG, PNG, and WEBP images are allowed." },
      { status: 400 },
    );
  }

  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    return Response.json(
      { success: false, error: "Image must be 5MB or smaller." },
      { status: 400 },
    );
  }

  const objectPath = `admin/${Date.now()}-${randomUUID()}.${extension}`;
  const uploadUrl = `${config.supabaseUrl}/storage/v1/object/${config.bucket}/${objectPath}`;

  const uploadResponse = await fetch(uploadUrl, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.serviceRoleKey}`,
      apikey: config.serviceRoleKey,
      "Content-Type": file.type,
      "x-upsert": "false",
    },
    body: file,
  });

  if (!uploadResponse.ok) {
    return Response.json(
      { success: false, error: "Unable to upload image to Supabase Storage." },
      { status: 502 },
    );
  }

  return Response.json({
    success: true,
    imageUrl: `${config.supabaseUrl}/storage/v1/object/public/${config.bucket}/${objectPath}`,
  });
}
