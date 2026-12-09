import { pool } from '../../config/db';
import { passwordHelpers } from '../../utils/passwordHelpers';
import { IUser } from './auth.interface';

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

export const AuthService = {
  registerUser,
};
