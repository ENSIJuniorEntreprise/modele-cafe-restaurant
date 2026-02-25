import Reservation from '../models/ReservationModel.js';
import MenuItem from '../models/MenuModel.js';
import Message from '../models/MessageModel.js';
import Order from '../models/OrderModel.js';


// @desc    Get dashboard stats
// @route   GET /api/dashboard/stats
// @access  Private/Admin
export const getDashboardStats = async (req, res, next) => {
  try {
    const totalReservations = await Reservation.countDocuments();
    const pendingReservations = await Reservation.countDocuments({ status: 'pending' });
    const todayReservations = await Reservation.countDocuments({
      date: {
        $gte: new Date(new Date().setHours(0, 0, 0, 0)),
        $lt: new Date(new Date().setHours(23, 59, 59, 999)),
      },
      status: 'confirmed' 
    });

    const totalMenuItems = await MenuItem.countDocuments();
    const unreadMessages = await Message.countDocuments({ isRead: false });
    const totalOrders = await Order.countDocuments();

    // Recent activity (Last 5 reservations)
    const recentReservations = await Reservation.find({})
        .sort({ createdAt: -1 })
        .limit(5);

    res.json({
      success: true,
      data: {
        totalReservations,
        pendingReservations,
        todayReservations,
        totalMenuItems,
        unreadMessages,
        totalOrders,
        recentReservations
      }
    });

  } catch (error) {
    next(error);
  }
};
