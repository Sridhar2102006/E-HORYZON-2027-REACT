import { apiRequest } from './api';

const EVENT_MODE = import.meta.env.VITE_EVENT_MODE || 'preview';

export async function submitEventRegistration(payload) {
  if (EVENT_MODE === 'preview' || !import.meta.env.VITE_API_BASE_URL) {
    return {
      mode: 'preview',
      validated: true,
      message: `Team "${payload.teamName}" (${payload.participationType === 'intra' ? 'Intra-College KEC' : 'Inter-College'}, ${payload.memberCount} ${payload.memberCount === 1 ? 'member' : 'members'}, ₹${payload.totalFee}) has been validated in this preview for ${payload.eventTitle}. Live registration submission will be connected on launch.`
    };
  }

  const formData = new FormData();
  formData.append('eventId', payload.eventId);
  formData.append('participationType', payload.participationType);
  formData.append('teamName', payload.teamName);
  formData.append('lead', JSON.stringify(payload.lead));
  formData.append('members', JSON.stringify(payload.members));
  if (payload.selectedTheme) {
    formData.append('selectedTheme', payload.selectedTheme);
  }
  payload.paymentFiles.forEach((file) => formData.append('paymentProof', file));

  return apiRequest('/registrations', {
    method: 'POST',
    body: formData
  });
}
