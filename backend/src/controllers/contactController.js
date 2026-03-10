const db = require('../config/db');

exports.submitMessage = async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: 'Name, email, and message are required.' });
    }

    const [result] = await db.execute(
      'INSERT INTO contact_messages (name, email, phone, message) VALUES (?, ?, ?, ?)',
      [name, email, phone || '', message]
    );

    res.status(201).json({ success: true, message: 'Message sent successfully! We will get back to you soon.' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error sending message.', error: error.message });
  }
};

exports.getAllMessages = async (req, res) => {
  try {
    const [messages] = await db.execute('SELECT * FROM contact_messages ORDER BY created_at DESC');
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching messages.', error: error.message });
  }
};

exports.markAsRead = async (req, res) => {
  try {
    const { id } = req.params;
    await db.execute('UPDATE contact_messages SET is_read = TRUE WHERE id = ?', [id]);
    res.json({ message: 'Message marked as read.' });
  } catch (error) {
    res.status(500).json({ message: 'Error updating message.', error: error.message });
  }
};

exports.deleteMessage = async (req, res) => {
  try {
    const { id } = req.params;
    await db.execute('DELETE FROM contact_messages WHERE id = ?', [id]);
    res.json({ message: 'Message deleted.' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting message.', error: error.message });
  }
};
