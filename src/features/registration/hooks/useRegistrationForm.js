import { useMemo, useState } from 'react';
import { buildQrRects, calculateRegistrationFee } from '../../../services/payment.service';
import { submitEventRegistration } from '../../../services/registration.service';
import { validateRegistration } from '../validation/registrationSchema';

export function useRegistrationForm(ev, selectedTheme) {
  const [participationType, setParticipationType] = useState(null);
  const [teamName, setTeamName] = useState('');
  const [leadName, setLeadName] = useState('');
  const [leadRoll, setLeadRoll] = useState('');
  const [leadCollege, setLeadCollege] = useState('');
  const [leadDeptSelect, setLeadDeptSelect] = useState('');
  const [leadDeptText, setLeadDeptText] = useState('');
  const [leadYear, setLeadYear] = useState('1');
  const [leadMobile, setLeadMobile] = useState('');
  const [leadEmail, setLeadEmail] = useState('');
  const [members, setMembers] = useState([]);
  const [paymentFiles, setPaymentFiles] = useState([]);
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');

  const qrRects = useMemo(() => buildQrRects(ev.id), [ev.id]);
  const maxExtra = Math.max(0, ev.maxTeam - 1);
  const memberCount = 1 + members.length;
  const totalFee = calculateRegistrationFee(ev, memberCount);
  const isIntra = participationType === 'intra';

  const selectType = (type) => {
    setParticipationType(type);
    setErrors({});
    setSuccessMessage('');
  };

  const addMember = () => {
    if (members.length >= maxExtra) return;
    setMembers((prev) => [...prev, { name: '', roll: '', mobile: '', email: '' }]);
  };

  const removeMember = (idx) => {
    setMembers((prev) => prev.filter((_, i) => i !== idx));
  };

  const updateMember = (idx, field, value) => {
    setMembers((prev) => prev.map((m, i) => (i === idx ? { ...m, [field]: value } : m)));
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
    setSuccessMessage(res.message);
  };

  const handleReset = () => {
    setTeamName('');
    setLeadName('');
    setLeadRoll('');
    setLeadCollege('');
    setLeadDeptSelect('');
    setLeadDeptText('');
    setLeadYear('1');
    setLeadMobile('');
    setLeadEmail('');
    setMembers([]);
    setPaymentFiles([]);
    setErrors({});
    setSuccessMessage('');
  };

  return {
    participationType,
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
    qrRects,
    maxExtra,
    memberCount,
    totalFee,
    selectType,
    addMember,
    removeMember,
    updateMember,
    handleSubmit,
    handleReset
  };
}
