import { EventDetailPage } from '../../../../features/registration/EventDetailPage';
import { eventConfig } from './event.config';

export function BPlanPage() {
  return <EventDetailPage eventId={eventConfig.id} />;
}
