import { EventDetailPage } from '../../../../features/registration/EventDetailPage';
import { eventConfig } from './event.config';

export function RisingCapitalPage() {
  return <EventDetailPage eventId={eventConfig.id} />;
}
