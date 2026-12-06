import { lstat, readdir } from 'node:fs/promises';
import path from 'node:path';

const publicRoot = path.resolve('public');
const forbidden = [];

async function walk(directory) {
  let entries;
  try {
    entries = await readdir(directory, { withFileTypes: true });
  } catch (error) {
    if (error.code === 'ENOENT') return;
    throw error;
  }

  for (const entry of entries) {
    const absolute = path.join(directory, entry.name);
    const relative = path.relative(publicRoot, absolute).split(path.sep).join('/');
    const parts = relative.split('/');
    const hasReservedImmutablePath = parts.includes('immutable') && (
      parts.includes('_next') || parts.includes('_vercel') || parts.includes('static')
    );
    const hasLegacySnapshot = parts.includes('legacy') || parts.includes('_next') || parts.includes('_vercel');
    const isOffendingFile = entry.name === '02lbu140748rr.js';

    if (hasReservedImmutablePath || hasLegacySnapshot || isOffendingFile) forbidden.push(relative);

    const stats = await lstat(absolute);
    if (stats.isDirectory() && !stats.isSymbolicLink()) await walk(absolute);
  }
}

await walk(publicRoot);

if (forbidden.length > 0) {
  console.error('Deployment asset validation failed. Reserved or inherited framework artifacts found:');
  for (const file of [...new Set(forbidden)].sort()) console.error(`- public/${file}`);
  process.exitCode = 1;
} else {
  console.log('Deployment asset validation passed: no inherited reserved framework artifacts found in public/.');
}
