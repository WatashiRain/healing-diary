import 'dotenv/config'; // Cách viết này ép Node.js nạp ngay lập tức biến môi trường khi quét qua dòng đầu tiên

import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.routes.js';
import diaryRoutes from './routes/diary.routes.js';

const app = express();

app.use(cors());
app.use(express.json());

// Định tuyến API
app.use('/api/auth', authRoutes);
app.use('/api/diary', diaryRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Căn phòng kỹ thuật số đang mở tại cổng ${PORT}`);
});