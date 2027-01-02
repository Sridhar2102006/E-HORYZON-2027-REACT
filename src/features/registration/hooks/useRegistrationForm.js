import { useMemo, useState } from 'react';
import { buildQrRects, calculateRegistrationFee } from '../../../services/payment.service';
import { fetchPaymentStatus, fetchReceiptByNumber } from '../../../services/billing.service';
import { submitEventRegistration } from '../../../services/registration.service';
import { validateRegistration } from '../validation/registrationSchema';

export function useRegistrationForm(ev, selectedTheme) {
  const minTeam = Math.max(1, ev.minTeam || 1);
  const minExtra = Math.max(0, minTeam - 1);
  const maxExtra = Math.max(minExtra, ev.maxTeam - 1);

  const [participationType, setParticipationType] = useState(null);
  const [step, setStep] = useState(1);
  const [teamName, setTeamName] = useState('');
  const [leadName, setLeadName] = useState('');
  const [leadRoll, setLeadRoll] = useState('');
  const [leadCollege, setLeadCollege] = useState('');
  const [leadDeptSelect, setLeadDeptSelect] = useState('');
  const [leadDeptText, setLeadDeptText] = useState('');
  const [leadYear, setLeadYear] = useState('1');
  const [leadMobile, setLeadMobile] = useState('');
  const [leadEmail, setLeadEmail] = useState('');
  const [members, setMembers] = useState(() =>
    Array.from({ length: minExtra }, () => ({ name: '', roll: '', mobile: '', email: '' }))
  );
  const [paymentFiles, setPaymentFiles] = useState([]);
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const [registrationResult, setRegistrationResult] = useState(null);
  const [issuedReceipt, setIssuedReceipt] = useState(null);
  const [receiptLookupError, setReceiptLookupError] = useState('');

  const qrRects = useMemo(() => buildQrRects(ev.id), [ev.id]);
  const memberCount = 1 + members.length;
  const totalFee = calculateRegistrationFee(ev, memberCount, participationType);
  const isIntra = participationType === 'intra';

  const selectType = (type) => {
    setParticipationType(type);
    setErrors({});
    setSuccessMessage('');
    setRegistrationResult(null);
    setIssuedReceipt(null);
    setReceiptLookupError('');
  };

  const addMember = () => {
    if (members.length >= maxExtra) return;
    setMembers((prev) => [...prev, { name: '', roll: '', mobile: '', email: '' }]);
  };

  const removeMember = (idx) => {
    if (members.length <= minExtra) return;
    setMembers((prev) => prev.filter((_, i) => i !== idx));
  };

  const updateMember = (idx, field, value) => {
    setMembers((prev) => prev.map((m, i) => (i === idx ? { ...m, [field]: value } : m)));
  };

  const setTeamSize = (targetSize) => {
    const clamped = Math.max(minTeam, Math.min(ev.maxTeam, Number(targetSize) || minTeam));
    const desiredExtra = clamped - 1;
    setMembers((prev) => {
      if (prev.length === desiredExtra) return prev;
      if (prev.length > desiredExtra) return prev.slice(0, desiredExtra);
      const extra = Array.from({ length: desiredExtra - prev.length }, () => ({
        name: '',
        roll: '',
        mobile: '',
        email: ''
      }));
      return [...prev, ...extra];
    });
  };

  const goToDetails = () => {
    if (!participationType) return;
    setErrors({});
    setStep(2);
  };

  const goToPayment = () => {
    const nextErrors = validateRegistration({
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
      skipProof: true
    });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setStep(3);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = validateRegistration({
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
      paymentFiles
    });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const res = await submitEventRegistration({
      eventId: ev.id,
      eventTitle: ev.title,
      participationType,
      teamName: teamName.trim(),
      selectedTheme,
      lead: {
        name: leadName.trim(),
        roll: leadRoll.trim(),
        college: isIntra ? 'Kongu Engineering College' : leadCollege.trim(),
        department: isIntra ? leadDeptSelect : leadDeptText.trim(),
        year: leadYear,
        mobile: leadMobile.trim(),
        email: leadEmail.trim().toLowerCase()
      },
      members,
      memberCount,
      totalFee,
      paymentFiles
    });
    setRegistrationResult(res);
    setSuccessMessage(res.message);
  };

  const refreshLiveReceipt = async () => {
    if (!registrationResult?.paymentId) return;
    setReceiptLookupError('');
    try {
      const status = await fetchPaymentStatus(registrationResult.paymentId);
      setRegistrationResult((prev) => (prev ? { ...prev, ...status } : prev));
      if (status.publicBillNumber) {
        const receiptData = await fetchReceiptByNumber(status.publicBillNumber, {
          registrationCode: registrationResult.registrationCode,
          email: leadEmail.trim().toLowerCase()
        });
        setIssuedReceipt(receiptData);
      }
    } catch (err) {
      setReceiptLookupError(err?.message || 'Unable to fetch payment status.');
    }
  };

  const handleReset = () => {
    setStep(1);
    setTeamName('');
    setLeadName('');
    setLeadRoll('');
    setLeadCollege('');
    setLeadDeptSelect('');
    setLeadDeptText('');
    setLeadYear('1');
    setLeadMobile('');
    setLeadEmail('');
    setMembers(Array.from({ length: minExtra }, () => ({ name: '', roll: '', mobile: '', email: '' })));
    setPaymentFiles([]);
    setErrors({});
    setSuccessMessage('');
    setRegistrationResult(null);
    setIssuedReceipt(null);
    setReceiptLookupError('');
  };

  return {
    participationType,
    step,
    setStep,
    isIntra,
    teamName,
    setTeamName,
    leadName,
    setLeadName,
    leadRoll,
    setLeadRoll,
    leadCollege,
    setLeadCollege,
    leadDeptSelect,
    setLeadDeptSelect,
    leadDeptText,
    setLeadDeptText,
    leadYear,
    setLeadYear,
    leadMobile,
    setLeadMobile,
    leadEmail,
    setLeadEmail,
    members,
    paymentFiles,
    setPaymentFiles,
    errors,
    setErrors,
    successMessage,
    registrationResult,
    issuedReceipt,
    receiptLookupError,
    refreshLiveReceipt,
    qrRects,
    minTeam,
    minExtra,
    maxExtra,
    memberCount,
    totalFee,
    selectType,
    setTeamSize,
    goToDetails,
    goToPayment,
    addMember,
    removeMember,
    updateMember,
    handleSubmit,
    handleReset
  };
}
