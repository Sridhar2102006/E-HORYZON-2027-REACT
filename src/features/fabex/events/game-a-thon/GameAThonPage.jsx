import { EventDetailPage } from '../../../../features/registration/EventDetailPage';
import { eventConfig } from './event.config';

export function GameAThonPage() {
  return <EventDetailPage eventId={eventConfig.id} />;
}
