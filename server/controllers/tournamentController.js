import Tournament from '../models/Tournament.js';
import Registration from '../models/Registration.js';

export async function getTournaments(_req, res) {
  const tournaments = await Tournament.find().populate('organizer', 'name email').sort({ date: 1 });
  const counts = await Registration.aggregate([{ $match: { status: 'registered' } }, { $group: { _id: '$tournament', count: { $sum: 1 } } }]);
  const countMap = Object.fromEntries(counts.map(x => [x._id.toString(), x.count]));
  res.json(tournaments.map(t => ({ ...t.toObject(), registeredPlayers: countMap[t._id.toString()] || 0 })));
}

export async function getTournament(req, res) {
  const tournament = await Tournament.findById(req.params.id).populate('organizer', 'name email');
  if (!tournament) return res.status(404).json({ message: 'Tournament not found.' });
  const registeredPlayers = await Registration.countDocuments({ tournament: tournament._id, status: 'registered' });
  res.json({ ...tournament.toObject(), registeredPlayers });
}

export async function createTournament(req, res) {
  const { name, game, description, date, location, maxPlayers, prize, status } = req.body;
  if (!name || !game || !description || !date || !location || !maxPlayers) return res.status(400).json({ message: 'Name, game, description, date, location and max players are required.' });
  const tournament = await Tournament.create({ name, game, description, date, location, maxPlayers, prize, status, organizer: req.user.id });
  res.status(201).json(tournament);
}

export async function updateTournament(req, res) {
  const tournament = await Tournament.findById(req.params.id);
  if (!tournament) return res.status(404).json({ message: 'Tournament not found.' });
  if (req.user.role !== 'admin' && tournament.organizer.toString() !== req.user.id) return res.status(403).json({ message: 'Only the organizer or an admin can update this tournament.' });

  Object.assign(tournament, req.body);
  await tournament.save();
  res.json(tournament);
}

export async function deleteTournament(req, res) {
  const tournament = await Tournament.findById(req.params.id);
  if (!tournament) return res.status(404).json({ message: 'Tournament not found.' });
  if (req.user.role !== 'admin' && tournament.organizer.toString() !== req.user.id) return res.status(403).json({ message: 'Only the organizer or an admin can delete this tournament.' });
  await Registration.deleteMany({ tournament: tournament._id });
  await tournament.deleteOne();
  res.json({ message: 'Tournament deleted.' });
}
