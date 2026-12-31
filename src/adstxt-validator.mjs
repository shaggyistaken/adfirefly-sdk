#!/usr/bin/env node
// Zero-dependency IAB Tech Lab ads.txt / app-ads.txt 1.1 validator (CLI + ESM library)
// Browser version (zero uploads): https://adfirefly.com/ads-txt
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

const DOMAIN_RE = /^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i;
const DIRECTIVES = new Set(['OWNERDOMAIN', 'MANAGERDOMAIN', 'CONTACT', 'SUBDOMAIN', 'INVENTORYPARTNERDOMAIN']);
const HEX_TAG_RE = /^[a-f0-9]{16}$/i;

export function validateAdsTxt(content) {
  const lines = String(content || '').split(/\r?\n/);
  const errors = [];
  const warnings = [];
  const seen = new Set();
  const relBySeat = new Map();
  let records = 0;
  let directives = 0;

  lines.forEach((rawLine, idx) => {
    const lineNo = idx + 1;
    const noComment = rawLine.split('#')[0].trim();
    if (!noComment) return;

    if (noComment.includes('=')) {
      const eq = noComment.indexOf('=');
      const key = noComment.slice(0, eq).trim().toUpperCase();
      const val = noComment.slice(eq + 1).trim();
      if (!DIRECTIVES.has(key)) {
        warnings.push({ line: lineNo, message: `Unknown variable directive "${key}".` });
      } else if (!val) {
        errors.push({ line: lineNo, message: `Directive "${key}" has an empty value.` });
      } else if (['OWNERDOMAIN', 'MANAGERDOMAIN', 'SUBDOMAIN', 'INVENTORYPARTNERDOMAIN'].includes(key) && !DOMAIN_RE.test(val)) {
        errors.push({ line: lineNo, message: `Directive "${key}" expects a valid domain name (got "${val}").` });
      }
      directives++;
      return;
    }

    const parts = noComment.split(',').map((p) => p.trim());
    if (parts.length < 3 || parts.length > 4) {
      errors.push({ line: lineNo, message: `Expected 3 or 4 comma-separated fields, got ${parts.length}.` });
      return;
    }

    const [domain, accountId, relationship, certId = ''] = parts;
    const relUpper = relationship.toUpperCase();

    if (!DOMAIN_RE.test(domain)) {
      errors.push({ line: lineNo, message: `Invalid advertising system domain "${domain}".` });
    }
    if (!accountId || /\s/.test(accountId)) {
      errors.push({ line: lineNo, message: `Invalid publisher account ID "${accountId}".` });
    }
    if (relUpper !== 'DIRECT' && relUpper !== 'RESELLER') {
      errors.push({ line: lineNo, message: `Relationship must be DIRECT or RESELLER (got "${relationship}").` });
    } else if (relationship !== relUpper) {
      warnings.push({ line: lineNo, message: `Use uppercase "${relUpper}" instead of "${relationship}".` });
    }
    if (certId && !HEX_TAG_RE.test(certId) && certId.length < 8) {
      warnings.push({ line: lineNo, message: `Unusual certification authority ID "${certId}".` });
    }

    const key = `${domain.toLowerCase()},${accountId},${relUpper}`;
    if (seen.has(key)) {
      warnings.push({ line: lineNo, message: `Duplicate record for ${domain}, ${accountId}, ${relUpper}.` });
    }
    seen.add(key);

    const seatKey = `${domain.toLowerCase()},${accountId}`;
    const prevRel = relBySeat.get(seatKey);
    if (prevRel && prevRel !== relUpper) {
      warnings.push({ line: lineNo, message: `Conflicting DIRECT/RESELLER relationship for ${domain}, ${accountId}.` });
    }
    relBySeat.set(seatKey, relUpper);
    records++;
  });

  return { ok: errors.length === 0, records, directives, errors, warnings };
}

function runCli() {
  const target = process.argv[2];
  if (!target || target === '-h' || target === '--help') {
    console.log('Usage: adstxt-validate <path-to-ads.txt>\nBrowser tool (zero uploads): https://adfirefly.com/ads-txt');
    process.exit(target ? 0 : 1);
  }
  const text = fs.readFileSync(target, 'utf8');
  const res = validateAdsTxt(text);
  console.log(`Checked ${res.records} records and ${res.directives} directives.`);
  for (const e of res.errors) console.error(`ERROR   line ${e.line}: ${e.message}`);
  for (const w of res.warnings) console.warn(`WARNING line ${w.line}: ${w.message}`);
  process.exit(res.ok ? 0 : 1);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runCli();
}
