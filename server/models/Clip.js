const mongoose=require("mongoose");


const ClipSchema = new mongoose.Schema({
  owner: { 
    type: mongoose.Schema.Types.ObjectId,
     ref: 'User', 
     required: true },
  code: { 
    type: String, 
    required: true,
     unique: true },
  content: {
     type: String,
      required: true
     },
  createdAt: {
     type: Date, 
     default: Date.now },
  expiresAt: { 
    type: Date,
     required: true } 
});

ClipSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

module.exports = mongoose.model('Clip', ClipSchema);
