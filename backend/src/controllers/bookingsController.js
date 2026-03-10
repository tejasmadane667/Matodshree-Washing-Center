const db = require('../config/db');

exports.createBooking = async (req, res) => {
  try {
    // Accept both camelCase (frontend) and snake_case field names
    const service_id = req.body.serviceId || req.body.service_id;
    const car_type = req.body.carType || req.body.car_type;
    const booking_date = req.body.bookingDate || req.body.booking_date;
    const booking_time = req.body.bookingTime || req.body.booking_time;
    const notes = req.body.notes || '';
    const user_id = req.user.id;

    if (!service_id || !car_type || !booking_date || !booking_time) {
      return res.status(400).json({ success: false, message: 'Missing required booking fields.' });
    }

    const [result] = await db.execute(
      'INSERT INTO bookings (user_id, service_id, car_type, booking_date, booking_time, notes, status) VALUES (?, ?, ?, ?, ?, ?, "pending")',
      [user_id, service_id, car_type, booking_date, booking_time, notes]
    );

    res.status(201).json({ success: true, message: 'Booking created successfully!', id: result.insertId });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error creating booking.', error: error.message });
  }
};

exports.getUserBookings = async (req, res) => {
  try {
    const user_id = req.user.id;
    const [bookings] = await db.execute(`
      SELECT b.*, s.service_name, s.price, s.duration 
      FROM bookings b 
      LEFT JOIN services s ON b.service_id = s.id 
      WHERE b.user_id = ? 
      ORDER BY b.booking_date DESC, b.booking_time DESC
    `, [user_id]);

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching bookings.', error: error.message });
  }
};

exports.getBookingById = async (req, res) => {
  try {
    const { id } = req.params;
    const user_id = req.user.id;

    const [bookings] = await db.execute(`
      SELECT b.*, s.service_name, s.price, s.duration 
      FROM bookings b 
      LEFT JOIN services s ON b.service_id = s.id 
      WHERE b.id = ? AND b.user_id = ?
    `, [id, user_id]);

    if (bookings.length === 0) {
      return res.status(404).json({ message: 'Booking not found or unauthorized.' });
    }

    res.json(bookings[0]);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching booking details.', error: error.message });
  }
};

exports.cancelBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const user_id = req.user.id;

    const [result] = await db.execute('DELETE FROM bookings WHERE id = ? AND user_id = ?', [id, user_id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Booking not found or unauthorized.' });
    }

    res.json({ message: 'Booking cancelled successfully.' });
  } catch (error) {
    res.status(500).json({ message: 'Error cancelling booking.', error: error.message });
  }
};
