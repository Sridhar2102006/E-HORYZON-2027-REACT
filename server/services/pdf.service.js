function pdfEscape(str) {
  return String(str || '')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
    .replace(/[^\x20-\x7E]/g, ' ');
}

export function formatInrFromPaise(paise) {
  const rupees = (Number(paise || 0) / 100).toFixed(2);
  return `INR ${rupees}`;
}

/**
 * Generates an authentic, printable %PDF-1.4 receipt from authoritative server-side bill data.
 * Never exposes internal DB primary keys or internal semantic identifiers.
 */
export function generateReceiptPdfBuffer({ bill, items, verifyUrl }) {
  const billNo = bill.bill_number || bill.publicBillNumber;
  const regCode = bill.registration_code || bill.registrationCode || bill.registration_id || '';
  const billStatus = bill.bill_status || bill.billStatus;
  const issuedAt = bill.issued_at || bill.issuedAt;
  const eventTitle = bill.event_title || bill.eventTitle;
  const participantName = bill.participant_name || bill.participantName;
  const teamName = bill.team_name || bill.teamName || participantName;
  const memberCount = bill.member_count ?? bill.memberCount ?? 1;
  const regCategory = bill.registration_category || bill.participationType || '';
  const paymentMethod = bill.payment_method || bill.paymentMethod || '';
  const maskedRef = bill.masked_txn_ref || bill.maskedTransactionRef || '';
  const finalPaise = bill.final_paid_paise ?? bill.finalPaise ?? 0;

  const lines = [
    { text: 'E-HORYZON 2K27  |  OFFICIAL PAYMENT RECEIPT', size: 15, y: 760, bold: true },
    { text: 'Innovation and Entrepreneurship Forum (IEF@KEC) · Kongu Engineering College', size: 9.5, y: 742 },
    { text: '------------------------------------------------------------------------------------', size: 10, y: 726 },
    { text: `Public Bill Number : ${billNo}`, size: 11, y: 704, bold: true },
    { text: `Registration Ref   : ${String(regCode).slice(0, 16).toUpperCase()}`, size: 10, y: 686 },
    { text: `Receipt Status     : ${billStatus}  (Payment Verified)`, size: 10, y: 668, bold: true },
    { text: `Issued At          : ${issuedAt}`, size: 9.5, y: 650 },
    { text: '------------------------------------------------------------------------------------', size: 10, y: 634 },
    { text: `Event / Workshop   : ${eventTitle}`, size: 10.5, y: 614, bold: true },
    { text: `Participant / Lead : ${participantName}`, size: 10, y: 596 },
    { text: `Team Name          : ${teamName}  (${memberCount} ${memberCount === 1 ? 'member' : 'members'})`, size: 10, y: 578 },
    { text: `Category           : ${regCategory}`, size: 10, y: 560 },
    { text: `Payment Method     : ${paymentMethod}`, size: 10, y: 542 },
    { text: `Transaction Ref    : ${maskedRef}`, size: 10, y: 524 },
    { text: '------------------------------------------------------------------------------------', size: 10, y: 508 },
    { text: 'Itemized Fee Breakdown:', size: 10.5, y: 490, bold: true }
  ];

  let y = 472;
  for (const item of items) {
    lines.push({
      text: `  - ${item.description}  (Qty ${item.quantity} x ${formatInrFromPaise(item.unit_paise)}) = ${formatInrFromPaise(item.total_paise)}`,
      size: 9.5,
      y
    });
    y -= 18;
  }

  y -= 6;
  lines.push({ text: '------------------------------------------------------------------------------------', size: 10, y });
  y -= 20;
  lines.push({ text: `TOTAL AMOUNT PAID  : ${formatInrFromPaise(finalPaise)}`, size: 12, y, bold: true });
  y -= 28;
  lines.push({ text: 'Verification URL (Scan QR or visit):', size: 9.5, y, bold: true });
  y -= 16;
  lines.push({ text: verifyUrl, size: 8.5, y });
  y -= 24;
  lines.push({ text: 'Note: This is an electronically verified receipt (not a GST tax invoice).', size: 8.5, y });

  const streamOps = ['BT'];
  for (const l of lines) {
    const font = l.bold ? '/F2' : '/F1';
    streamOps.push(`${font} ${l.size} Tf`);
    streamOps.push(`1 0 0 1 48 ${l.y} Tm`);
    streamOps.push(`(${pdfEscape(l.text)}) Tj`);
  }
  streamOps.push('ET');
  const contentStream = streamOps.join('\n');

  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${Buffer.byteLength(contentStream, 'utf8')} >>\nstream\n${contentStream}\nendstream\nendobj\n`
  ];

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, 'utf8'));
    pdf += obj;
  }
  const xrefPos = Buffer.byteLength(pdf, 'utf8');
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF\n`;

  return Buffer.from(pdf, 'utf8');
}
