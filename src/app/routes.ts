import { createBrowserRouter } from 'react-router';
import { Login } from './components/Login';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { MissionList } from './components/MissionList';
import { MissionDetail } from './components/MissionDetail';
import { Profile } from './components/Profile';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Login,
  },
  {
    path: '/',
    Component: Layout,
    children: [
      {
        path: 'dashboard',
        Component: Dashboard,
      },
      {
        path: 'missions',
        Component: MissionList,
      },
      {
        path: 'missions/:id',
        Component: MissionDetail,
      },
      {
        path: 'profile',
        Component: Profile,
      },
    ],
  },
]);
