import { ArenaNav } from '../components/ArenaNav';
import { Footer } from '../components/Footer';

export function ArenaLayout({ active, backTo = '/#events', showBazaar = false, children }) {
  return (
    <>
      <ArenaNav active={active} backTo={backTo} showBazaar={showBazaar} />
      <main>{children}</main>
      <Footer
        links={[
          { label: 'Home', to: '/' },
          { label: 'Schedule', to: '/schedule' },
          { label: 'Udyami Bazzar', to: '/udyami-bazzar' },
          { label: 'About us', to: '/about' }
        ]}
      />
    </>
  );
}
