const Profile = require('../models/Profile.model');
const User = require('../models/User.model');

exports.getProfile = async (req, res) => {
  try {
    const profile = await Profile.findById(req.params.userId);
    if (!profile) return res.status(404).json({ error: 'Profil introuvable' });
    res.json(profile);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

exports.createProfile = async (req, res) => {
  try {
    const { userId, preferences } = req.body;
    if (!userId) return res.status(400).json({ error: 'userId requis' });

    const user = await User.findById(userId);
    if (!user) return res.status(400).json({ error: "L'utilisateur SQL n'existe pas" });

    const created = await Profile.create({ _id: String(userId), preferences });
    res.status(201).json(created);
  } catch (e) {
    console.error(e);
    if (e.code === 11000) return res.status(409).json({ error: 'Profil déjà existant' });
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const { preferences, historyItem } = req.body;
    const update = {};
    if (preferences) update.preferences = preferences;
    if (historyItem) update.$push = { history: historyItem };

    const updated = await Profile.findByIdAndUpdate(
      req.params.userId,
      update,
      { new: true, upsert: false }
    );
    if (!updated) return res.status(404).json({ error: 'Profil introuvable' });
    res.json(updated);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

exports.getUserFull = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ error: 'Utilisateur introuvable' });
    const profile = await Profile.findById(String(req.params.id));
    res.json({ user, profile });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};
