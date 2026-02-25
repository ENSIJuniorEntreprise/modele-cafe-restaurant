import mongoose from 'mongoose';

const reservationSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: [true, 'Please add a name'],
  },
  phone: {
    type: String,
    required: [true, 'Please add a phone number'],
  },
  email: {
    type: String,
    required: [true, 'Please add an email'],
  },
  date: {
    type: String, // Or Date, but string 'YYYY-MM-DD' is often easier for simple slots
    required: [true, 'Please add a date'],
  },
  time: {
    type: String,
    required: [true, 'Please add a time'],
  },
  numberOfGuests: {
    type: Number,
    required: [true, 'Please add number of guests'],
  },
  message: {
    type: String,
  },
  items: [
    {
      name: String,
      price: Number,
      quantity: Number,
      id: String
    }
  ],
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'cancelled'],
    default: 'pending',
  },
}, {
  timestamps: true,
});

const Reservation = mongoose.model('Reservation', reservationSchema);
export default Reservation;
