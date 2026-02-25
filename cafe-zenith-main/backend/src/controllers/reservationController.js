import Reservation from '../models/ReservationModel.js';
import { sendEmail } from '../services/emailService.js';

// @desc    Create new reservation
// @route   POST /api/reservations
// @access  Public
export const createReservation = async (req, res, next) => {
  try {
    const { name, email, phone, date, time, guests, specialRequests } = req.body;

    const reservation = new Reservation({
      name,
      email,
      phone,
      date,
      time,
      guests,
      specialRequests,
    });

    const createdReservation = await reservation.save();

    // Send confirmation email
    const emailSubject = `Confirmation de votre réservation chez Cafe Zenith`;
    const emailText = `
      Bonjour ${name},

      Votre réservation a été reçue pour le ${new Date(date).toLocaleDateString()} à ${time} pour ${guests} personnes.
      
      Statut actuel: En attente de confirmation.
      
      Nous vous contacterons bientôt si nous avons besoin de plus d'informations.

      Merci,
      L'équipe Cafe Zenith
    `;
    
    // We don't want to fail the response if email fails, just log it
    try {
        await sendEmail({
            email,
            subject: emailSubject,
            message: emailText
        });
    } catch (err) {
        console.error('Email sending failed:', err);
    }

    res.status(201).json({ success: true, data: createdReservation });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all reservations
// @route   GET /api/reservations
// @access  Private/Admin
export const getReservations = async (req, res, next) => {
  try {
    const reservations = await Reservation.find({}).sort({ date: 1, time: 1 });
    res.json({ success: true, data: reservations });
  } catch (error) {
    next(error);
  }
};

// @desc    Get reservation by ID
// @route   GET /api/reservations/:id
// @access  Private/Admin
export const getReservationById = async (req, res, next) => {
  try {
    const reservation = await Reservation.findById(req.params.id);

    if (reservation) {
      res.json({ success: true, data: reservation });
    } else {
      res.status(404);
      throw new Error('Reservation not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Update reservation status
// @route   PUT /api/reservations/:id
// @access  Private/Admin
export const updateReservationStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const reservation = await Reservation.findById(req.params.id);

    if (reservation) {
      reservation.status = status;
      const updatedReservation = await reservation.save();

      // Notify user on status change
      if (status === 'confirmed' || status === 'cancelled') {
         const subject = `Mise à jour de votre réservation - Cafe Zenith`;
         const message = `Bonjour ${reservation.name},\n\nLe statut de votre réservation a changé: ${status.toUpperCase()}.\n\nMerci,\nL'équipe Cafe Zenith`;
         try {
            await sendEmail(reservation.email, subject, message);
         } catch(err) {
             console.error('Status update email failed:', err);
         }
      }

      res.json({ success: true, data: updatedReservation });
    } else {
      res.status(404);
      throw new Error('Reservation not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Delete reservation
// @route   DELETE /api/reservations/:id
// @access  Private/Admin
export const deleteReservation = async (req, res, next) => {
  try {
    const reservation = await Reservation.findById(req.params.id);

    if (reservation) {
      await reservation.deleteOne();
      res.json({ success: true, message: 'Reservation removed' });
    } else {
      res.status(404);
      throw new Error('Reservation not found');
    }
  } catch (error) {
    next(error);
  }
};
