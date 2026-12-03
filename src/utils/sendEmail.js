const nodemailer = require("nodemailer");

const escapeHtml = (value) =>
    String(value).replace(/[&<>"']/g, (char) => {
        const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
        return map[char];
    });

exports.sendResetEmail = async (to, name, link) => {
    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
        throw new Error("SMTP_USER or SMTP_PASS is missing in .env");
    }

    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
        },
    });

    const safeName = escapeHtml(name);

    await transporter.sendMail({
        from: `"Sulaiman Portfolio" <${process.env.SMTP_USER}>`,
        to,
        subject: "Reset your admin password",
        text: `Hello ${name},\n\nUse this link to reset your admin password. It expires in 15 minutes and works only once:\n${link}\n\nIf you did not request this, you can ignore this email.`,
        html: `<div style="font-family:Arial,Helvetica,sans-serif;max-width:480px;margin:0 auto;padding:24px;background:#111827;color:#e2e8f0;border-radius:12px">
<h2 style="margin:0 0 12px;color:#ffffff">Reset your password</h2>
<p style="margin:0 0 16px">Hello ${safeName},</p>
<p style="margin:0 0 20px;color:#cbd5e1">Click the button below to choose a new admin password. This link expires in <strong>15 minutes</strong> and works only once.</p>
<p style="margin:0 0 24px"><a href="${link}" style="display:inline-block;padding:12px 24px;background:#7c3aed;color:#ffffff;text-decoration:none;border-radius:8px;font-weight:bold">Reset Password</a></p>
<p style="margin:0;font-size:12px;color:#94a3b8">If you did not request this, you can ignore this email.</p>
</div>`,
    });
};