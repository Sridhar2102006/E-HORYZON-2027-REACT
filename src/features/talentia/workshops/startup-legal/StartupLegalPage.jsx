import { EventDetailPage } from '../../../../features/registration/EventDetailPage';
import { eventConfig } from './event.config';

export function StartupLegalPage() {
  return <EventDetailPage eventId={eventConfig.id} />;
}
