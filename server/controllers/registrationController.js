import Registration from '../models/Registration.js';
import Tournament from '../models/Tournament.js';

export async function registerForTournament(req, res) {
  const tournament = await Tournament.findById(req.params.tournamentId);
  if (!tournament) return res.status(404).json({ message: 'Tournament not found.' });
  if (tournament.status === 'completed') return res.status(400).json({ message: 'This tournament is completed.' });

  const existing = await Registration.findOne({ user: req.user.id, tournament: tournament._id });
  if (existing && existing.status === 'registered') return res.status(409).json({ message: 'You are already registered.' });

  const count = await Registration.countDocuments({ tournament: tournament._id, status: 'registered' });
  if (count >= tournament.maxPlayers) return res.status(400).json({ message: 'This tournament is full.' });

  const registration = existing
    ? await Registration.findByIdAndUpdate(existing._id, { status: 'registered' }, { new: true })
    : await Registration.create({ user: req.user.id, tournament: tournament._id });
  res.status(201).json(registration);
}

export async function getMyRegistrations(req, res) {
  const registrations = await Registration.find({ user: req.user.id }).populate('tournament').sort({ createdAt: -1 });
  res.json(registrations);
}

export async function cancelRegistration(req, res) {
  const registration = await Registration.findOne({ _id: req.params.id, user: req.user.id });
  if (!registration) return res.status(404).json({ message: 'Registration not found.' });
  registration.status = 'cancelled';
  await registration.save();
  res.json(registration);
}
