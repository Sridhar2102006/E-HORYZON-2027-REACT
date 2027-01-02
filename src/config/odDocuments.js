import { EHORYZON_EVENTS } from './eventsData';

export const OD_DATES = [
  { key: '2027-02-19', label: 'Day 1 · Feb 19, 2027', shortLabel: 'Feb 19, 2027' },
  { key: '2027-02-20', label: 'Day 2 · Feb 20, 2027', shortLabel: 'Feb 20, 2027' },
  { key: '2027-02-21', label: 'Day 3 · Feb 21, 2027', shortLabel: 'Feb 21, 2027' }
];

/**
 * Registry of coordinator-uploaded OD files keyed by `${eventId}:${dateKey}`.
 * Add an entry when a coordinator uploads a signed OD PDF or image to `public/assets/od/`:
 * Example:
 * 'mech-arena:2027-02-19': {
 *   fileUrl: '/assets/od/mech-arena-2027-02-19.pdf',
 *   fileType: 'pdf',
 *   uploadedBy: 'Rithesh V K (Event Coordinator)',
 *   uploadedAt: '2027-02-18'
 * }
 */
export const OD_UPLOADS = {};

export function getOdDocument(eventId, dateKey) {
  const ev = EHORYZON_EVENTS[eventId] || Object.values(EHORYZON_EVENTS)[0];
  const dateObj = OD_DATES.find((d) => d.key === dateKey) || OD_DATES[0];
  const upload = OD_UPLOADS[`${ev.id}:${dateObj.key}`] || null;

  return {
    event: ev,
    date: dateObj,
    status: upload?.fileUrl ? 'uploaded' : 'pending',
    fileUrl: upload?.fileUrl || '',
    fileType: upload?.fileType || 'pdf',
    uploadedBy: upload?.uploadedBy || '',
    uploadedAt: upload?.uploadedAt || ''
  };
}
