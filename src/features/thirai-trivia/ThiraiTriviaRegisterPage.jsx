import { EventDetailPage } from '../../features/registration/EventDetailPage';
import { eventConfig } from './event.config';

export function ThiraiTriviaRegisterPage() {
  return <EventDetailPage eventId={eventConfig.id} />;
}
