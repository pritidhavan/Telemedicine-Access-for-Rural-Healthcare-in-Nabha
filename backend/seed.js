require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt   = require('bcryptjs');
const User     = require('./models/User');

mongoose.connect(process.env.MONGO_URI).then(async () => {
  console.log('✅ MongoDB Connected');

  await User.deleteMany({});

  const hash = async (pw) => await bcrypt.hash(pw, 10);

  const users = [
    // ── ADMIN ──
    {
      name: 'Admin Nabha', email: 'admin@nabha.com',
      password: await hash('password123'),
      role: 'admin', isApproved: true,
    },

    // ── DOCTORS ──
    {
      name: 'Priya Sharma', email: 'doctor@nabha.com',
      password: await hash('password123'),
      role: 'doctor', isApproved: true,
      specialization: 'General Physician', qualification: 'MBBS, MD',
      experience: 8, consultationFee: 0,
      bio: 'Experienced general physician serving rural Punjab for 8 years.',
      phone: '9876543210', village: 'Nabha',
    },
    {
      name: 'Rajesh Kumar', email: 'doctor2@nabha.com',
      password: await hash('password123'),
      role: 'doctor', isApproved: true,
      specialization: 'Paediatrician', qualification: 'MBBS, DCH',
      experience: 5, consultationFee: 50,
      bio: 'Child specialist with focus on rural healthcare.',
      phone: '9876543211', village: 'Nabha',
    },
    {
      name: 'Sunita Verma', email: 'doctor3@nabha.com',
      password: await hash('password123'),
      role: 'doctor', isApproved: true,
      specialization: 'Gynaecologist', qualification: 'MBBS, MS',
      experience: 12, consultationFee: 100,
      bio: 'Women health specialist, serving Nabha region.',
      phone: '9876543212', village: 'Nabha',
    },
    {
      name: 'Amit Singh', email: 'doctor4@nabha.com',
      password: await hash('password123'),
      role: 'doctor', isApproved: true,
      specialization: 'Cardiologist', qualification: 'MBBS, DM',
      experience: 15, consultationFee: 200,
      bio: 'Heart specialist with 15 years experience.',
      phone: '9876543213', village: 'Patiala',
    },
    {
      name: 'Neha Gupta', email: 'doctor5@nabha.com',
      password: await hash('password123'),
      role: 'doctor', isApproved: false, // pending approval
      specialization: 'Dermatologist', qualification: 'MBBS, DVD',
      experience: 3, consultationFee: 150,
      bio: 'Skin specialist, recently joined Nabha PHC.',
      phone: '9876543214', village: 'Nabha',
    },

    // ── PATIENTS ──
    {
      name: 'Rajvir Singh', email: 'patient@nabha.com',
      password: await hash('password123'),
      role: 'patient', isApproved: true,
      phone: '9529514174', age: 35,
      gender: 'male', village: 'Nabha',
    },
    {
      name: 'Gurpreet Kaur', email: 'patient2@nabha.com',
      password: await hash('password123'),
      role: 'patient', isApproved: true,
      phone: '9529514175', age: 28,
      gender: 'female', village: 'Barnala',
    },
    {
      name: 'Harjinder Pal', email: 'patient3@nabha.com',
      password: await hash('password123'),
      role: 'patient', isApproved: true,
      phone: '9529514176', age: 52,
      gender: 'male', village: 'Kakrala',
    },
    {
      name: 'Manpreet Brar', email: 'patient4@nabha.com',
      password: await hash('password123'),
      role: 'patient', isApproved: true,
      phone: '9529514177', age: 19,
      gender: 'female', village: 'Nabha',
    },
    {
      name: 'Sukhwinder Gill', email: 'patient5@nabha.com',
      password: await hash('password123'),
      role: 'patient', isApproved: true,
      phone: '9529514178', age: 67,
      gender: 'male', village: 'Smailpur',
    },

    // ── ASHA ──
    {
      name: 'Baljeet Kaur', email: 'asha@nabha.com',
      password: await hash('password123'),
      role: 'asha', isApproved: true,
      phone: '9876500001', village: 'Nabha',
    },
    {
      name: 'Sarabjeet Sandhu', email: 'asha2@nabha.com',
      password: await hash('password123'),
      role: 'asha', isApproved: true,
      phone: '9876500002', village: 'Kakrala',
    },
  ];

  await User.insertMany(users);
  console.log(`✅ Seeded ${users.length} users successfully!\n`);

  users.forEach(u => {
    console.log(`  ${u.role.toUpperCase().padEnd(8)} ${u.email.padEnd(30)} password123`);
  });

  console.log('\n🎉 Done!');
  process.exit(0);
}).catch(err => {
  console.error('❌ Error:', err.message);
  process.exit(1);
});