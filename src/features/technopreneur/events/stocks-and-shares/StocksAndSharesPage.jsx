import { EventDetailPage } from '../../../../features/registration/EventDetailPage';
import { eventConfig } from './event.config';

export function StocksAndSharesPage() {
  return <EventDetailPage eventId={eventConfig.id} />;
}
