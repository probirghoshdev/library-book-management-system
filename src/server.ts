import app from './app';
import config from './config';
import { pool } from './config/db';
import { initDB } from './config/initDB';

const startServer = async () => {
  try {
    const time = await pool.query('SELECT NOW()');
    // console.log('Database connected successfully on', time.rows[0].now);
    const bdst = new Date(time.rows[0].now).toLocaleString('en-GB', {
      timeZone: 'Asia/Dhaka',
      timeZoneName: 'short',
    });
    console.log('Database connected successfully on', bdst);

    await initDB();

    app.listen(config.port, () => {
      console.log(
        `Library Book Management Server listening on port ${config.port}`,
      );
    });
  } catch (error) {
    console.error('Error starting server:', error);
  }
};

startServer();
