import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const prisma = new PrismaClient();

export const register = async (req, res) => {
    const { username, password } = req.body;
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await prisma.user.create({
            data: { username, password: hashedPassword }
        });
        res.status(201).json({ message: "Căn phòng nhỏ đã được tạo thành công." });
    } catch (error) {
        res.status(400).json({ error: "Tên đăng nhập này đã tồn tại rồi." });
    }
};

export const login = async (req, res) => {
    const { username, password } = req.body;
    try {
        const user = await prisma.user.findUnique({ where: { username } });
        if (!user) {
            return res.status(401).json({ error: "Tài khoản hoặc mật khẩu chưa đúng rồi." });
        }

        // Kiểm tra mật khẩu mã hóa
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ error: "Tài khoản hoặc mật khẩu chưa đúng rồi." });
        }

        // Tạo chuỗi token bảo mật JWT
        const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, { expiresIn: '1d' });

        // Trả dữ liệu về cho Frontend mượt mà
        return res.json({ token, username: user.username });
    } catch (error) {
        // Dòng này cực kỳ quan trọng: In lỗi chi tiết ra Terminal của IntelliJ để chúng ta bắt bệnh
        console.error("Lỗi đăng nhập chi tiết tại Backend:", error);
        return res.status(500).json({ error: "Hệ thống đang bận một chút, thử lại sau nhé." });
    }
};