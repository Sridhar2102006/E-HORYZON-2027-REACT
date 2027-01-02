import { lazy } from 'react';
import { Navigate, useSearchParams } from 'react-router-dom';
import { getEventRoute } from '../config/eventsData';

const HomePage = lazy(() => import('../features/home/HomePage').then((m) => ({ default: m.HomePage })));
const SchedulePage = lazy(() => import('../features/schedule/SchedulePage').then((m) => ({ default: m.SchedulePage })));
const AboutPage = lazy(() => import('../features/about/AboutPage').then((m) => ({ default: m.AboutPage })));
const FabEXPage = lazy(() => import('../features/fabex/FabEXPage').then((m) => ({ default: m.FabEXPage })));
const TechnopreneurPage = lazy(() =>
  import('../features/technopreneur/TechnopreneurPage').then((m) => ({ default: m.TechnopreneurPage }))
);
const TalentiaPage = lazy(() => import('../features/talentia/TalentiaPage').then((m) => ({ default: m.TalentiaPage })));
const WorkshopsPage = lazy(() =>
  import('../features/workshops/WorkshopsPage').then((m) => ({ default: m.WorkshopsPage }))
);
const ThiraiTriviaPage = lazy(() =>
  import('../features/thirai-trivia/ThiraiTriviaPage').then((m) => ({ default: m.ThiraiTriviaPage }))
);
const ThiraiTriviaRegisterPage = lazy(() =>
  import('../features/thirai-trivia/ThiraiTriviaRegisterPage').then((m) => ({ default: m.ThiraiTriviaRegisterPage }))
);
const UdyamiBazaarPage = lazy(() =>
  import('../features/udyami-bazaar/UdyamiBazaarPage').then((m) => ({ default: m.UdyamiBazaarPage }))
);
const PitchForTomorrowPage = lazy(() =>
  import('../features/flagship/pitch-for-tomorrow/PitchForTomorrowPage').then((m) => ({
    default: m.PitchForTomorrowPage
  }))
);
const VerifyReceiptPage = lazy(() =>
  import('../features/billing/VerifyReceiptPage').then((m) => ({ default: m.VerifyReceiptPage }))
);
const AdminBillingPage = lazy(() =>
  import('../features/billing/AdminBillingPage').then((m) => ({ default: m.AdminBillingPage }))
);
const CoordinatorVerifyPage = lazy(() =>
  import('../features/billing/CoordinatorVerifyPage').then((m) => ({ default: m.CoordinatorVerifyPage }))
);

// FabEX individual events
const MechArenaPage = lazy(() =>
  import('../features/fabex/events/mech-arena/MechArenaPage').then((m) => ({ default: m.MechArenaPage }))
);
const ElectricalOdysseyPage = lazy(() =>
  import('../features/fabex/events/electrical-odyssey/ElectricalOdysseyPage').then((m) => ({
    default: m.ElectricalOdysseyPage
  }))
);
const PromptWarPage = lazy(() =>
  import('../features/fabex/events/prompt-war/PromptWarPage').then((m) => ({ default: m.PromptWarPage }))
);
const WebifyPage = lazy(() =>
  import('../features/fabex/events/webify/WebifyPage').then((m) => ({ default: m.WebifyPage }))
);
const BuildscapePage = lazy(() =>
  import('../features/fabex/events/buildscape/BuildscapePage').then((m) => ({ default: m.BuildscapePage }))
);
const MasterChefManiaPage = lazy(() =>
  import('../features/fabex/events/master-chef-mania/MasterChefManiaPage').then((m) => ({
    default: m.MasterChefManiaPage
  }))
);

// Technopreneur individual events
const IplAuctionPage = lazy(() =>
  import('../features/technopreneur/events/ipl-auction/IplAuctionPage').then((m) => ({ default: m.IplAuctionPage }))
);
const StocksAndSharesPage = lazy(() =>
  import('../features/technopreneur/events/stocks-and-shares/StocksAndSharesPage').then((m) => ({
    default: m.StocksAndSharesPage
  }))
);
const BPlanPage = lazy(() =>
  import('../features/technopreneur/events/b-plan/BPlanPage').then((m) => ({ default: m.BPlanPage }))
);
const Frame360Page = lazy(() =>
  import('../features/technopreneur/events/frame-360/Frame360Page').then((m) => ({ default: m.Frame360Page }))
);

// Talentia individual workshops
const ProductMarketFitPage = lazy(() =>
  import('../features/workshops/sessions/product-market-fit/ProductMarketFitPage').then((m) => ({
    default: m.ProductMarketFitPage
  }))
);
const BusinessMarketFitPage = lazy(() =>
  import('../features/workshops/sessions/business-market-fit/BusinessMarketFitPage').then((m) => ({
    default: m.BusinessMarketFitPage
  }))
);
const RisingCapitalPage = lazy(() =>
  import('../features/workshops/sessions/rising-capital/RisingCapitalPage').then((m) => ({
    default: m.RisingCapitalPage
  }))
);
const IprManagementPage = lazy(() =>
  import('../features/workshops/sessions/ipr-management/IprManagementPage').then((m) => ({
    default: m.IprManagementPage
  }))
);
const StartupLegalPage = lazy(() =>
  import('../features/workshops/sessions/startup-legal/StartupLegalPage').then((m) => ({
    default: m.StartupLegalPage
  }))
);

function LegacyEventRedirect() {
  const [params] = useSearchParams();
  const id = params.get('id') || 'mech-arena';
  if (id === 'detx-forum') return <Navigate to="/technopreneur/frame-360" replace />;
  return <Navigate to={getEventRoute(id)} replace />;
}

export const routes = [
  { path: '/', element: <HomePage /> },
  { path: '/schedule', element: <SchedulePage /> },
  { path: '/about', element: <AboutPage /> },
  { path: '/flagship/pitch-for-tomorrow', element: <PitchForTomorrowPage /> },
  { path: '/flagship/pitch-forge', element: <PitchForTomorrowPage /> },

  { path: '/fabex', element: <FabEXPage /> },
  { path: '/fabex/mech-arena', element: <MechArenaPage /> },
  { path: '/fabex/electrical-odyssey', element: <ElectricalOdysseyPage /> },
  { path: '/fabex/prompt-war', element: <PromptWarPage /> },
  { path: '/fabex/webify', element: <WebifyPage /> },
  { path: '/fabex/webkraft', element: <WebifyPage /> },
  { path: '/fabex/buildscape', element: <BuildscapePage /> },
  { path: '/fabex/master-chef-mania', element: <MasterChefManiaPage /> },

  { path: '/technopreneur', element: <TechnopreneurPage /> },
  { path: '/technopreneur/ipl-auction', element: <IplAuctionPage /> },
  { path: '/technopreneur/stocks-and-shares', element: <StocksAndSharesPage /> },
  { path: '/technopreneur/b-plan', element: <BPlanPage /> },
  { path: '/technopreneur/frame-360', element: <Frame360Page /> },

  { path: '/talentia', element: <TalentiaPage /> },

  { path: '/workshops', element: <WorkshopsPage /> },
  { path: '/workshops/product-market-fit', element: <ProductMarketFitPage /> },
  { path: '/workshops/business-market-fit', element: <BusinessMarketFitPage /> },
  { path: '/workshops/rising-capital', element: <RisingCapitalPage /> },
  { path: '/workshops/ipr-management', element: <IprManagementPage /> },
  { path: '/workshops/startup-legal', element: <StartupLegalPage /> },

  { path: '/talentia/product-market-fit', element: <Navigate to="/workshops/product-market-fit" replace /> },
  { path: '/talentia/business-market-fit', element: <Navigate to="/workshops/business-market-fit" replace /> },
  { path: '/talentia/rising-capital', element: <Navigate to="/workshops/rising-capital" replace /> },
  { path: '/talentia/ipr-management', element: <Navigate to="/workshops/ipr-management" replace /> },
  { path: '/talentia/startup-legal', element: <Navigate to="/workshops/startup-legal" replace /> },

  { path: '/thirai-trivia', element: <ThiraiTriviaPage /> },
  { path: '/thirai-trivia/register', element: <ThiraiTriviaRegisterPage /> },
  { path: '/udyami-bazzar', element: <UdyamiBazaarPage /> },
  { path: '/verify/:token', element: <VerifyReceiptPage /> },
  { path: '/admin/billing', element: <AdminBillingPage /> },
  { path: '/coordinator/verify', element: <CoordinatorVerifyPage /> },

  // Legacy .html & query-parameter compatibility routes
  { path: '/index.html', element: <Navigate to="/" replace /> },
  { path: '/schedule.html', element: <Navigate to="/schedule" replace /> },
  { path: '/about.html', element: <Navigate to="/about" replace /> },
  { path: '/fabex.html', element: <Navigate to="/fabex" replace /> },
  { path: '/technopreneur.html', element: <Navigate to="/technopreneur" replace /> },
  { path: '/talentia.html', element: <Navigate to="/talentia" replace /> },
  { path: '/thirai-trivia.html', element: <Navigate to="/thirai-trivia" replace /> },
  { path: '/udyami-bazzar.html', element: <Navigate to="/udyami-bazzar" replace /> },
  { path: '/pitch-for-tomorrow.html', element: <Navigate to="/flagship/pitch-for-tomorrow" replace /> },
  { path: '/event', element: <LegacyEventRedirect /> },
  { path: '/event.html', element: <LegacyEventRedirect /> },

  { path: '*', element: <Navigate to="/" replace /> }
];
