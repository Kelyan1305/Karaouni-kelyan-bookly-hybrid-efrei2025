const { Schema, model } = require('mongoose');

const HistorySchema = new Schema({
  bookTitle: String,
  note: Number,
  comment: String,
  date: { type: Date, default: Date.now }
},{ _id: false });

const ProfileSchema = new Schema({
  _id: { type: String, required: true }, // id SQL en string
  preferences: {
    favoriteGenres: [String],
    favoriteAuthors: [String]
  },
  history: [HistorySchema]
}, { timestamps: true, collection: 'profiles' });

module.exports = model('Profile', ProfileSchema);
