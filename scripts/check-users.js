// Quick script to check existing users in database
import mongoose from 'mongoose';
import { UserModel } from '../src/user/user.model.js';

async function checkUsers() {
    try {
        await mongoose.connect(process.env.MONGODB_URL || 'mongodb://localhost:27017/mongoose_tutorial');
        
        const users = await UserModel.find({}, { email: 1, name: 1, role: 1 });
        
        console.log('Existing users:');
        console.table(users.map(u => ({ 
            id: u._id.toString().slice(-8), 
            email: u.email, 
            name: u.name, 
            role: u.role 
        })));
        
        console.log(`\nTotal users: ${users.length}`);
        
        await mongoose.disconnect();
    } catch (error) {
        console.error('Error:', error);
    }
}

checkUsers();