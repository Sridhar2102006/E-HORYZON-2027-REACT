import { EventDetailPage } from '../../../features/registration/EventDetailPage';
import { eventConfig } from './event.config';

export function PitchForTomorrowPage() {
  return <EventDetailPage eventId={eventConfig.id} isDedicatedPft />;
}
