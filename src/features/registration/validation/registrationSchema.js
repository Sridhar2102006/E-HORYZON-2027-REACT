export function validateRegistration({
  participationType,
  teamName,
  leadName,
  leadRoll,
  leadCollege,
  leadDeptSelect,
  leadDeptText,
  leadMobile,
  leadEmail,
  members,
  paymentFiles,
  skipProof = false
}) {
  const errors = {};
  const isIntra = participationType === 'intra';

  if (!teamName.trim()) errors.teamName = true;
  if (!leadName.trim()) errors.leadName = true;
  if (!leadRoll.trim()) errors.leadRoll = true;

  if (isIntra) {
    if (!leadDeptSelect.trim()) errors.leadDeptSelect = true;
  } else {
    if (!leadCollege.trim()) errors.leadCollege = true;
    if (!leadDeptText.trim()) errors.leadDeptText = true;
  }

  if (!/^\+?\d[\d\s-]{8,}$/.test(leadMobile.trim())) errors.leadMobile = true;

  const emailTrim = leadEmail.trim().toLowerCase();
  const emailOk = isIntra
    ? /^[^\s@]+@kongu\.edu$/.test(emailTrim)
    : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrim);
  if (!emailOk) errors.leadEmail = true;

  members.forEach((m, idx) => {
    if (!m.name.trim()) errors[`member_${idx}_name`] = true;
    if (!m.roll.trim()) errors[`member_${idx}_roll`] = true;
    if (!m.mobile.trim()) errors[`member_${idx}_mobile`] = true;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m.email.trim())) errors[`member_${idx}_email`] = true;
  });

  if (!skipProof && !paymentFiles.length) errors.proof = true;

  return errors;
}
