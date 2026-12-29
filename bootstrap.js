const bcrypt = require('bcryptjs');
const { isDemoMode } = require('./config');
const demo = require('./store');

async function ensureDefaultSettings() {
  if (isDemoMode()) {
    return demo.initDefaultSettings();
  }
  const Settings = require('./models').Settings;
  let s = await Settings.findOne({ key: 'main' });
  if (!s) {
    s = await Settings.create({
      key: 'main',
      eventName: 'MIDNIGHT EVENT',
      eventDate: '2026-12-31',
      eventDateDisplay: '31 DECEMBER 2026',
      eventTagline: "A Premium New Year's Eve Experience",
      eventDescription:
        'Ring in the New Year under the stars. Exclusive passes, world-class entertainment, and an unforgettable night at Midnight Event.',
      venue: 'Jaipur, Rajasthan',
      passPrices: { single: 1999, couple: 3499, family: 5999 },
      passLabels: { single: 'Single Pass', couple: 'Couple Pass', family: 'Family Pass' },
      passPeople: { single: 1, couple: 2, family: 4 },
      upiId: 'midnight@upi',
      upiPayeeName: 'Midnight Event',
      paymentQrUrl: '/upi-qr-placeholder.svg',
      logoUrl: '/logo.svg',
      contactEmail: process.env.ADMIN_EMAIL || 'krishnasaxena315@gmail.com',
      contactWhatsApp: '+91 98765 43210',
      emailNotificationsEnabled: true,
    });
  }
  return s.toObject();
}

async function ensureDefaultAdmin() {
  if (isDemoMode()) {
    return demo.initDefaultAdmin();
  }
  const Admin = require('./models').Admin;
  const email = (process.env.ADMIN_EMAIL || 'krishnasaxena315@gmail.com').toLowerCase();
  let admin = await Admin.findOne({ email });
  if (!admin) {
    const password = process.env.ADMIN_PASSWORD || 'Admin@Midnight2026';
    const passwordHash = await bcrypt.hash(password, 12);
    admin = await Admin.create({ email, passwordHash, name: 'Event Admin' });
    console.log('  Default admin created');
  }
  return admin;
}

module.exports = { ensureDefaultSettings, ensureDefaultAdmin };
