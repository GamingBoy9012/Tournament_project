
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { lazy, Suspense } from 'react';

import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';

const Home = lazy(() => import('./pages/Home'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const Tournaments = lazy(() => import('./pages/Tournaments'));
const TournamentDetails = lazy(() => import('./pages/TournamentDetails'));
const TournamentForm = lazy(() => import('./pages/TournamentForm'));
const Registrations = lazy(() => import('./pages/Registrations'));
const Users = lazy(() => import('./pages/Users'));

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<p>Loading...</p>}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/tournaments" element={<Tournaments />} />
            <Route path="/tournaments/:id" element={<TournamentDetails />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route element={<ProtectedRoute roles={['organizer', 'admin']} />}>
              <Route path="/tournaments/new" element={<TournamentForm />} />
              <Route path="/tournaments/:id/edit" element={<TournamentForm />} />
            </Route>

            <Route element={<ProtectedRoute />}>
              <Route path="/registrations" element={<Registrations />} />
            </Route>

            <Route element={<ProtectedRoute roles={['admin']} />}>
              <Route path="/users" element={<Users />} />
            </Route>
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
