import { EventDetailPage } from '../../../../features/registration/EventDetailPage';
import { eventConfig } from './event.config';

export function Frame360Page() {
  return <EventDetailPage eventId={eventConfig.id} />;
}
