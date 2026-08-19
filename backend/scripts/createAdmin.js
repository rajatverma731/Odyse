const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const path = require('path');
const User = require('../models/User');

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected');
    } catch (err) {
        console.error('MongoDB connection error:', err);
        process.exit(1);
    }
};

const createAdmin = async () => {
    await connectDB();

    const adminEmail = process.env.ADMIN_EMAIL;
    const adminPassword = process.env.ADMIN_PASSWORD;
    const adminName = process.env.ADMIN_NAME;

    if (!adminEmail || !adminPassword || !adminName) {
        console.error('Missing admin credentials in .env file');
        process.exit(1);
    }

    try {
        const existingAdmin = await User.findOne({ email: adminEmail });

        if (existingAdmin) {
            existingAdmin.role = 'admin';
            existingAdmin.password = adminPassword; // FORCE UPDATE PASSWORD
            await existingAdmin.save();
            console.log(`Updated user ${adminEmail} to admin role and reset admin password.`);
        } else {
            console.log(`Creating admin user ${adminEmail}...`);
            const adminUser = new User({
                name: adminName,
                email: adminEmail,
                phone: '0000000000', // default temp phone
                role: 'admin'
            });

            const salt = await bcrypt.genSalt(10);
            adminUser.password = await bcrypt.hash(adminPassword, salt);
            
            // disable the pre-save hook since we hash it here manually 
            // but our current pre-save hook is actually fine and we can just use `User.create`
            // Wait, our pre-save hook automatically hashes password if modified.
            // Let's rely on the pre-save hook we fixed earlier.
            
            await User.create({
                name: adminName,
                email: adminEmail,
                phone: '0000000000',
                password: adminPassword,
                role: 'admin'
            });

            console.log('Admin account created successfully.');
        }
        process.exit();
    } catch (err) {
        console.error('Error creating admin:', err);
        process.exit(1);
    }
};

createAdmin();
