import { EventDetailPage } from '../../../../features/registration/EventDetailPage';
import { eventConfig } from './event.config';

export function IplAuctionPage() {
  return <EventDetailPage eventId={eventConfig.id} />;
}
