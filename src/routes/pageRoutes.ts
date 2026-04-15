import HomePage from '@/pages/HomePage';
import BestiaryPage from '@/pages/BestiaryPage';
import CreaturePage from '@/pages/CreaturePage';

export const pageRouteMap = [
  {
    index: true,
    path: '/',
    slug: 'HomePage',
    Element: HomePage,
  },
  {
    path: '/bestiary',
    slug: 'BestiaryPage',
    Element: BestiaryPage,
  },
  {
    path: '/bestiary/:id',
    slug: 'CreaturePage',
    Element: CreaturePage,
  },
];
