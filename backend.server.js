const express = require('express');
const nodemailer = require('nodemailer'); // 메신저/이메일 발송용
const bodyParser = require('body-parser');
const app = express();

app.use(bodyParser.json());

// 상담 데이터 저장 및 알림 전송 API
app.post('/api/consultation', async (req, res) => {
    const { name, phone, content } = req.body;

    // 1. 데이터베이스 저장 로직 (예: MongoDB, MySQL)
    // await db.collection('consultations').insertOne({ name, phone, content, date: new Date() });

    // 2. 운영자에게 자동 알림 발송 (Nodemailer 사용 예시)
    let transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: { user: 'lawfirm_admin@gmail.com', pass: 'yourpassword' }
    });

    let mailOptions = {
        from: 'website@joyul.com',
        to: 'shin@joyul.com', // 신용진 변호사님 수신 이메일
        subject: `[신규 상담 신청] ${name}님의 신청입니다.`,
        text: `성함: ${name}\n연락처: ${phone}\n내용: ${content}`
    };

    try {
        await transporter.sendMail(mailOptions);
        res.status(200).json({ success: true, message: "상담 신청이 완료되었습니다." });
    } catch (error) {
        res.status(500).json({ success: false, message: "메시지 발송 실패" });
    }
});

app.listen(3000, () => console.log('Law firm backend running on port 3000'));