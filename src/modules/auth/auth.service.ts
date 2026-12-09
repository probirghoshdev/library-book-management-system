import { pool } from '../../config/db';
import { passwordHelpers } from '../../utils/passwordHelpers';
import { IUser } from './auth.interface';

// Register a new user
const registerUser = async (payload: IUser) => {
  try {
    const { username, name, email, password, role } = payload;

    const hashedPassword = await passwordHelpers.hashPassword(password);

    const result = await pool.query(
      `INSERT INTO users (username, name, email, password, role) VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [username, name, email, hashedPassword, role],
    );
    return result.rows[0];
  } catch (error) {
    console.error('Error registering user:', error);
    throw new Error('Error registering user');
  }
};

// Login a user
const loginUser = async (email: string, password: string) => {
  try {
    const isUserExist = await pool.query(
      `SELECT * FROM users WHERE email = $1`,
      [email],
    );
    if (isUserExist.rowCount === 0) {
      throw new Error('User not found');
    }
    const user = isUserExist.rows[0];
    const isMatch = await passwordHelpers.comparePassword(
      password,
      user.password,
    );
    if (!isMatch) {
      throw new Error('Invalid credentials');
    }
    const result = await pool.query(
      `UPDATE users SET last_login = CURRENT_TIMESTAMP WHERE id = $1 RETURNING *`,
      [user.id],
    );
    return result.rows[0];
  } catch (error) {
    if (
      error instanceof Error &&
      ['User not found', 'Invalid credentials'].includes(error.message)
    ) {
      throw error;
    }

    console.error('Error logging in user:', error);
    throw new Error('Error logging in user');
  }
};

export const AuthService = {
  registerUser,
  loginUser,
};
