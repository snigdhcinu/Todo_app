
import 'dotenv/config';
import app           from './app.js';
import { connectDB } from './db/connect.js';

const PORT = process.env.PORT || 5000;

const listenOnPort = () => {
    app.listen(PORT, () => {
        // TODO: @snigdh | implement a custom logger library and use here.
        console.log(`Server is running on http://localhost:${PORT}`);
    });
}

(async () => {
  try {
        await connectDB(process.env.MONGODB_URI);
        listenOnPort ();
    } catch (err) {
        console.error('Failed to start:', err);
        process.exit(1);
    }
})();

