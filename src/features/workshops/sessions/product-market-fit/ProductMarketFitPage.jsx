import { EventDetailPage } from '../../../../features/registration/EventDetailPage';
import { eventConfig } from './event.config';

export function ProductMarketFitPage() {
  return <EventDetailPage eventId={eventConfig.id} />;
}
