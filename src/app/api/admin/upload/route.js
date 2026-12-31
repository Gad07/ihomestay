import fs from 'node:fs/promises';
import path from 'node:path';
import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/adminAuth';

const MAX_BYTES = 5 * 1024 * 1024; // 5MB
const IMAGE_EXTS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif']);

function safeSlug(filename) {
  const base = path.basename(filename, path.extname(filename));
  const clean = base.toLowerCase().replaceAll(/[^a-z0-9-_]/g, '-').replaceAll(/-+/g, '-').slice(0, 48);
  return clean || 'asset';
}

export async function POST(request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  let formData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid multipart upload.' }, { status: 400 });
  }

  const file = formData.get('file');
  const folder = String(formData.get('folder') || 'uploads');

  if (!file || typeof file.arrayBuffer !== 'function') {
    return NextResponse.json({ ok: false, error: 'No file provided.' }, { status: 400 });
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  if (buffer.length === 0 || buffer.length > MAX_BYTES) {
    return NextResponse.json({ ok: false, error: 'File must be between 1 byte and 5 MB.' }, { status: 400 });
  }

  const ext = path.extname(file.name || '').toLowerCase();
  const stamp = Date.now().toString(36);
  const name = `${safeSlug(file.name || 'file')}-${stamp}${ext}`;

  if (folder === 'lottie' && ext === '.json') {
    try {
      const parsed = JSON.parse(buffer.toString('utf8'));
      if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.layers)) {
        return NextResponse.json({ ok: false, error: 'Invalid Lottie JSON file.' }, { status: 400 });
      }
    } catch {
      return NextResponse.json({ ok: false, error: 'Invalid JSON syntax.' }, { status: 400 });
    }
    const dir = path.join(process.cwd(), 'public', 'lottie');
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(path.join(dir, name), buffer);
    return NextResponse.json({ ok: true, url: `/lottie/${name}` });
  }

  if (!IMAGE_EXTS.has(ext)) {
    return NextResponse.json(
      { ok: false, error: 'Allowed image formats: PNG, JPG, JPEG, WEBP, GIF (or .json for Lottie).' },
      { status: 400 }
    );
  }

  const targetDir = folder === 'partners' ? 'partners' : 'uploads';
  const dir = path.join(process.cwd(), 'public', 'images', targetDir);
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, name), buffer);

  return NextResponse.json({ ok: true, url: `/images/${targetDir}/${name}` });
}
