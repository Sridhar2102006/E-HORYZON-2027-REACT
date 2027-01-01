import { EventDetailPage } from '../../../../features/registration/EventDetailPage';
import { eventConfig } from './event.config';

export function ElectricalOdysseyPage() {
  return <EventDetailPage eventId={eventConfig.id} />;
}
