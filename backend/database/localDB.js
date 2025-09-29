const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

class LocalDatabase {
  constructor() {
    this.dbPath = path.join(__dirname, 'data');
    this.usersFile = path.join(this.dbPath, 'users.json');
    this.assessmentsFile = path.join(this.dbPath, 'assessments.json');
    
    // Ensure database directory exists
    if (!fs.existsSync(this.dbPath)) {
      fs.mkdirSync(this.dbPath, { recursive: true });
    }
    
    // Initialize files if they don't exist
    this.initializeFiles();
  }

  initializeFiles() {
    if (!fs.existsSync(this.usersFile)) {
      fs.writeFileSync(this.usersFile, JSON.stringify([], null, 2));
    }
    if (!fs.existsSync(this.assessmentsFile)) {
      fs.writeFileSync(this.assessmentsFile, JSON.stringify([], null, 2));
    }
  }

  readUsers() {
    try {
      const data = fs.readFileSync(this.usersFile, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      console.error('Error reading users file:', error);
      return [];
    }
  }

  writeUsers(users) {
    try {
      fs.writeFileSync(this.usersFile, JSON.stringify(users, null, 2));
      return true;
    } catch (error) {
      console.error('Error writing users file:', error);
      return false;
    }
  }

  // Find user by email
  findUserByEmail(email) {
    const users = this.readUsers();
    return users.find(user => user.email === email);
  }

  // Find user by ID
  findUserById(id) {
    const users = this.readUsers();
    return users.find(user => user._id === id);
  }

  // Create new user
  async createUser(userData) {
    try {
      const users = this.readUsers();
      
      // Check if user already exists
      const existingUser = users.find(user => user.email === userData.email);
      if (existingUser) {
        throw new Error('User with this email already exists');
      }

      // Hash password
      const salt = await bcrypt.genSalt(12);
      const hashedPassword = await bcrypt.hash(userData.password, salt);

      // Create new user object
      const newUser = {
        _id: this.generateId(),
        name: userData.name,
        email: userData.email,
        password: hashedPassword,
        userType: userData.userType,
        phone: userData.phone || '',
        dateOfBirth: userData.dateOfBirth || '',
        gender: userData.gender || '',
        state: userData.state || '',
        city: userData.city || '',
        pincode: userData.pincode || '',
        specialization: userData.specialization || '',
        experience: userData.experience || '',
        qualifications: userData.qualifications || '',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        isActive: true
      };

      users.push(newUser);
      this.writeUsers(users);
      
      // Return user without password
      const { password, ...userWithoutPassword } = newUser;
      return userWithoutPassword;
    } catch (error) {
      throw error;
    }
  }

  // Verify user password
  async verifyPassword(email, password) {
    try {
      const user = this.findUserByEmail(email);
      if (!user) {
        return null;
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return null;
      }

      // Return user without password
      const { password: userPassword, ...userWithoutPassword } = user;
      return userWithoutPassword;
    } catch (error) {
      throw error;
    }
  }

  // Update user
  updateUser(id, updateData) {
    try {
      const users = this.readUsers();
      const userIndex = users.findIndex(user => user._id === id);
      
      if (userIndex === -1) {
        throw new Error('User not found');
      }

      users[userIndex] = {
        ...users[userIndex],
        ...updateData,
        updatedAt: new Date().toISOString()
      };

      this.writeUsers(users);
      
      // Return user without password
      const { password, ...userWithoutPassword } = users[userIndex];
      return userWithoutPassword;
    } catch (error) {
      throw error;
    }
  }

  // Delete user
  deleteUser(id) {
    try {
      const users = this.readUsers();
      const filteredUsers = users.filter(user => user._id !== id);
      
      if (users.length === filteredUsers.length) {
        throw new Error('User not found');
      }

      this.writeUsers(filteredUsers);
      return true;
    } catch (error) {
      throw error;
    }
  }

  // Generate unique ID
  generateId() {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
  }

  // Get all users (admin function)
  getAllUsers() {
    const users = this.readUsers();
    return users.map(user => {
      const { password, ...userWithoutPassword } = user;
      return userWithoutPassword;
    });
  }

  // Get user stats
  getUserStats() {
    const users = this.readUsers();
    return {
      total: users.length,
      athletes: users.filter(u => u.userType === 'athlete').length,
      coaches: users.filter(u => u.userType === 'coach').length,
      officials: users.filter(u => u.userType === 'sai_official').length,
      active: users.filter(u => u.isActive).length
    };
  }
}

module.exports = new LocalDatabase();
