import { Router } from 'express';
import { cancelRegistration, getMyRegistrations, registerForTournament } from '../controllers/registrationController.js';
import { requireAuth } from '../middleware/auth.js';
const router = Router();
router.use(requireAuth);
router.get('/mine', getMyRegistrations);
router.post('/:tournamentId', registerForTournament);
router.patch('/:id/cancel', cancelRegistration);
export default router;
