import { EventDetailPage } from '../../../../features/registration/EventDetailPage';
import { eventConfig } from './event.config';

export function PromptWarPage() {
  return <EventDetailPage eventId={eventConfig.id} />;
}
