const db = require('../config/db');

exports.getAllServices = async (req, res) => {
  try {
    const [services] = await db.execute('SELECT * FROM services ORDER BY created_at DESC');
    res.json(services);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching services.', error: error.message });
  }
};

exports.getServiceById = async (req, res) => {
  try {
    const { id } = req.params;
    const [services] = await db.execute('SELECT * FROM services WHERE id = ?', [id]);
    
    if (services.length === 0) {
      return res.status(404).json({ message: 'Service not found.' });
    }
    
    res.json(services[0]);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching service.', error: error.message });
  }
};

exports.createService = async (req, res) => {
  try {
    const { service_name, description, price, duration } = req.body;
    
    if (!service_name || !price || !duration) {
      return res.status(400).json({ message: 'Service name, price, and duration are required.' });
    }

    const [result] = await db.execute(
      'INSERT INTO services (service_name, description, price, duration) VALUES (?, ?, ?, ?)',
      [service_name, description || '', price, duration]
    );

    res.status(201).json({ message: 'Service created successfully.', id: result.insertId });
  } catch (error) {
    res.status(500).json({ message: 'Error creating service.', error: error.message });
  }
};

exports.updateService = async (req, res) => {
  try {
    const { id } = req.params;
    const { service_name, description, price, duration } = req.body;

    const [result] = await db.execute(
      'UPDATE services SET service_name=?, description=?, price=?, duration=?, updated_at=CURRENT_TIMESTAMP WHERE id=?',
      [service_name, description, price, duration, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Service not found.' });
    }

    res.json({ message: 'Service updated successfully.' });
  } catch (error) {
    res.status(500).json({ message: 'Error updating service.', error: error.message });
  }
};

exports.deleteService = async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await db.execute('DELETE FROM services WHERE id = ?', [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Service not found.' });
    }

    res.json({ message: 'Service deleted successfully.' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting service.', error: error.message });
  }
};
