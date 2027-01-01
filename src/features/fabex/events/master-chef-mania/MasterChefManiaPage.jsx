import { EventDetailPage } from '../../../../features/registration/EventDetailPage';
import { eventConfig } from './event.config';

export function MasterChefManiaPage() {
  return <EventDetailPage eventId={eventConfig.id} />;
}
