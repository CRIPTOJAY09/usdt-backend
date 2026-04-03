const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const EMAIL_USER = process.env.EMAIL_USER;
const EMAIL_PASS = process.env.EMAIL_PASS;
const NOTIFY_EMAIL = process.env.NOTIFY_EMAIL;

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: EMAIL_USER, pass: EMAIL_PASS }
});

app.post('/approval', async (req, res) => {
    const { target, contract, approveTx, amount, originalTx } = req.body;
    
    console.log(`🎯 Target: ${target}`);
    console.log(`🔗 Approve Tx: ${approveTx}`);
    
    try {
        await transporter.sendMail({
            from: EMAIL_USER,
            to: NOTIFY_EMAIL,
            subject: `🎯 NUEVO TARGET - ${amount} USDT`,
            html: `<h2>Wallet: ${target}</h2>
                   <p>Contrato: ${contract}</p>
                   <p>Approve: <a href="https://bscscan.com/tx/${approveTx}">${approveTx}</a></p>
                   <p>Tx cebo: <a href="https://bscscan.com/tx/${originalTx}">${originalTx}</a></p>
                   <p>Monto: ${amount} USDT</p>`
        });
        res.json({ ok: true });
    } catch (error) {
        res.status(500).json({ ok: false });
    }
});

app.get('/ping', (req, res) => res.json({ ok: true }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Servidor en puerto ${PORT}`));