import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    surname: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    age: { type: Number, required: true, min: 1 },
    image: {
      type: String,
      default: 'https://th.bing.com/th?id=OIF.vGaRgL6%2b1PANMzD2N9716g&r=0&o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3',
    },
    password: { type: String, required: true, minlength: 6 },
  },
  { timestamps: true }
);

const User = mongoose.model('User', userSchema);
export default User;
