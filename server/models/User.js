import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Jméno je povinné'], trim: true },
    surname: { type: String, required: [true, 'Příjmení je povinné'], trim: true },
    email: {
      type: String,
      required: [true, 'E-mail je povinný'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    age: { type: Number, required: [true, 'Věk je povinný'], min: 1, max: 130 },
    image: {
      type: String,
      default: 'https://placeholder.com',
    },
    password: { type: String, required: [true, 'Heslo je povinné'], minlength: 6 },
  },
  { timestamps: true }
);

// OPRAVA: U async funkce v Mongoose nepoužívat `next`!
userSchema.pre('save', async function () {
  if (!this.isModified('password')) return;
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model('User', userSchema);
export default User;
