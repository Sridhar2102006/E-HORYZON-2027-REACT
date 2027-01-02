export function maskTransactionRef(ref) {
  const s = String(ref || '').trim();
  if (!s) return 'N/A';
  if (s.length <= 4) return '****';
  return `${'*'.repeat(Math.max(4, s.length - 4))}${s.slice(-4)}`;
}

export function writeAuditLog(db, { correlationId, actorId, actorRole, action, targetType, targetId, reason = null, metadata = {} }) {
  db.prepare(
    `INSERT INTO audit_logs (correlation_id, actor_id, actor_role, action, target_type, target_id, reason, metadata_json, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    correlationId || 'system',
    actorId || 'system',
    actorRole || 'SYSTEM',
    action,
    targetType,
    targetId,
    reason,
    JSON.stringify(metadata),
    new Date().toISOString()
  );
}
