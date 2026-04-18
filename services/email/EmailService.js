const nodemailer = require("nodemailer");

class EmailService {

  constructor() { 
    this.transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      auth: {
        user: process.env.MAILER_EMAIL,
        pass: process.env.MAILER_SECRET_KEY,
      }
    });
  }

  async sendEmail( options ) {

    const { to, subject, htmlBody } = options;
    console.log("--- INICIANDO ENVÍO DE CORREO ---");
    console.log("Destinatario:", to);

    try {
      const info = await this.transporter.sendMail( {
        to: to,
        subject: subject,
        html: htmlBody
      });
      console.log("✅ Email enviado exitosamente:", info.response); 
      return true;
    } catch ( error ) {
      console.error("❌ ERROR CRÍTICO al enviar email:", error); 
      return false;
    }
  }
}

module.exports = EmailService;