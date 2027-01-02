import { createCheckoutOrder } from './billing.service';

const EVENT_MODE = import.meta.env.VITE_EVENT_MODE || 'preview';

export async function submitEventRegistration(payload) {
  if (EVENT_MODE === 'preview' || !import.meta.env.VITE_API_BASE_URL) {
    return {
      ok: true,
      mode: 'preview',
      registrationId: `EH27-PREVIEW-${Date.now().toString(36).toUpperCase()}`,
      message: `${payload.lead.name} (${payload.memberCount} ${
        payload.memberCount === 1 ? 'member' : 'members'
      }) registered for ${payload.eventTitle} (₹${payload.totalFee} preview).`
    };
  }

  const allMembers = [
    {
      name: payload.lead.name,
      email: payload.lead.email,
      phone: payload.lead.mobile,
      college: payload.lead.college,
      department: payload.lead.department
    },
    ...(payload.members || []).map((m) => ({
      name: m.name,
      email: m.email,
      phone: m.mobile,
      college: payload.lead.college,
      department: payload.lead.department
    }))
  ];

  const order = await createCheckoutOrder({
    eventId: payload.eventId,
    participationType: payload.participationType === 'inter' ? 'inter-college' : 'intra-college',
    leaderName: payload.lead.name,
    leaderEmail: payload.lead.email,
    leaderPhone: payload.lead.mobile,
    collegeName: payload.lead.college,
    department: payload.lead.department,
    yearOfStudy: payload.lead.year,
    teamName: payload.teamName || null,
    segmentId: payload.selectedTheme || null,
    members: allMembers,
    paymentMethod: payload.paymentMethod || 'STATIC_UPI'
  });

  return {
    ok: true,
    mode: 'live',
    registrationId: order.registrationCode,
    registrationCode: order.registrationCode,
    paymentId: order.paymentId,
    totalPaise: order.totalPaise,
    paymentStatus: order.paymentStatus,
    message: `Order ${order.registrationCode} created for ${order.eventTitle}. Pending payment verification.`
  };
}
