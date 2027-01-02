import { EventDetailPage } from '../../../../features/registration/EventDetailPage';
import { eventConfig } from './event.config';

export function IprManagementPage() {
  return <EventDetailPage eventId={eventConfig.id} />;
}
