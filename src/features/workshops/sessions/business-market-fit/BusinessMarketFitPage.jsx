import { EventDetailPage } from '../../../../features/registration/EventDetailPage';
import { eventConfig } from './event.config';

export function BusinessMarketFitPage() {
  return <EventDetailPage eventId={eventConfig.id} />;
}
