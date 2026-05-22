import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export const createEntry = async (req, res) => {
    const { title, content, mood, weather, isLocked, passwordPin, isHidden } = req.body;
    try {
        const entry = await prisma.diaryEntry.create({
            data: {
                title, content, mood, weather, isLocked, passwordPin, isHidden,
                userId: req.userId
            }
        });
        res.status(201).json(entry);
    } catch (error) {
        res.status(500).json({ error: "Chưa lưu được tâm tư rồi, thử lại nhé." });
    }
};

export const getEntries = async (req, res) => {
    try {
        const entries = await prisma.diaryEntry.findMany({
            where: { userId: req.userId },
            orderBy: { createdAt: 'desc' }
        });
        res.json(entries);
    } catch (error) {
        res.status(500).json({ error: "Không thể tải nhật ký." });
    }
};

export const deleteEntry = async (req, res) => {
    const { id } = req.params;
    try {
        await prisma.diaryEntry.delete({ where: { id: parseInt(id) } });
        res.json({ message: "Đã cất gọn ký ức này vào quá khứ." });
    } catch (error) {
        res.status(500).json({ error: "Không thể xóa bài viết." });
    }
};