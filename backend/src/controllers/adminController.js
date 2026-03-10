const db = require('../config/db');

exports.getAllBookings = async (req, res) => {
  try {
    const [bookings] = await db.execute(`
      SELECT b.*, u.name as user_name, u.email as user_email, u.phone as user_phone, s.service_name 
      FROM bookings b 
      LEFT JOIN users u ON b.user_id = u.id 
      LEFT JOIN services s ON b.service_id = s.id 
      ORDER BY b.created_at DESC
    `);
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching bookings.', error: error.message });
  }
};

exports.updateBookingStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ['pending', 'approved', 'completed', 'rejected'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid status value.' });
    }

    const [result] = await db.execute('UPDATE bookings SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?', [status, id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Booking not found.' });
    }

    res.json({ message: `Booking status updated to ${status}.` });
  } catch (error) {
    res.status(500).json({ message: 'Error updating booking.', error: error.message });
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    const [users] = await db.execute('SELECT id, name, email, phone, role, created_at FROM users ORDER BY created_at DESC');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching users.', error: error.message });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    // Prevent deleting the main admin or self if desired
    if (req.user.id == id) {
      return res.status(400).json({ message: 'Cannot delete yourself.' });
    }

    const [result] = await db.execute('DELETE FROM users WHERE id = ?', [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'User not found.' });
    }

    res.json({ message: 'User deleted successfully.' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting user.', error: error.message });
  }
};

exports.getStats = async (req, res) => {
  try {
    const [[usersResult]] = await db.execute('SELECT COUNT(*) as total_users FROM users');
    const [[customerResult]] = await db.execute('SELECT COUNT(*) as customer_count FROM users WHERE role = "customer"');
    const [[adminResult]] = await db.execute('SELECT COUNT(*) as admin_count FROM users WHERE role = "admin"');

    const [[bookingsResult]] = await db.execute('SELECT COUNT(*) as total_bookings FROM bookings');
    const [[pendingResult]] = await db.execute('SELECT COUNT(*) as pending_bookings FROM bookings WHERE status = "pending"');
    const [[approvedResult]] = await db.execute('SELECT COUNT(*) as approved_bookings FROM bookings WHERE status = "approved"');
    const [[completedResult]] = await db.execute('SELECT COUNT(*) as completed_bookings FROM bookings WHERE status = "completed"');

    const [[revenueResult]] = await db.execute(`
      SELECT SUM(s.price) as total_revenue 
      FROM bookings b 
      JOIN services s ON b.service_id = s.id 
      WHERE b.status = "completed"
    `);
    const [[servicesResult]] = await db.execute('SELECT COUNT(*) as total_services FROM services');

    // Contact messages stats
    const [[messagesResult]] = await db.execute('SELECT COUNT(*) as total_messages FROM contact_messages');
    const [[unreadResult]] = await db.execute('SELECT COUNT(*) as unread_messages FROM contact_messages WHERE is_read = FALSE');

    res.json({
      data: {
        totalUsers: usersResult.total_users,
        customerCount: customerResult.customer_count,
        adminCount: adminResult.admin_count,
        totalBookings: bookingsResult.total_bookings,
        pendingBookings: pendingResult.pending_bookings,
        approvedBookings: approvedResult.approved_bookings,
        completedBookings: completedResult.completed_bookings,
        totalRevenue: revenueResult.total_revenue || 0,
        totalServices: servicesResult.total_services,
        totalMessages: messagesResult.total_messages,
        unreadMessages: unreadResult.unread_messages
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching statistics.', error: error.message });
  }
};
