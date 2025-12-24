const nodemailer = require('nodemailer');

const sendEmail = async (to, subject, text) => {
    try {
        // Create a transporter
        // For testing, we can use Ethereal if no env vars are set, 
        // but here we prioritize env vars.
        let transporter;
        
        if (process.env.SMTP_HOST === 'smtp.ethereal.email' && process.env.SMTP_USER === 'ethereal_user') {
             // Generate test SMTP service account from ethereal.email
            let testAccount = await nodemailer.createTestAccount();
            
            transporter = nodemailer.createTransport({
                host: "smtp.ethereal.email",
                port: 587,
                secure: false, // true for 465, false for other ports
                auth: {
                    user: testAccount.user, // generated ethereal user
                    pass: testAccount.pass, // generated ethereal password
                },
            });
            console.log('Using Ethereal Test Account');
        } else {
            transporter = nodemailer.createTransport({
                host: process.env.SMTP_HOST,
                port: process.env.SMTP_PORT,
                secure: false, 
                auth: {
                    user: process.env.SMTP_USER,
                    pass: process.env.SMTP_PASS,
                },
            });
        }

        // Send mail with defined transport object
        let info = await transporter.sendMail({
            from: '"MERN CRUD App" <no-reply@example.com>', // sender address
            to: to, // list of receivers
            subject: subject, // Subject line
            text: text, // plain text body
            // html: "<b>Hello world?</b>", // html body
        });

        console.log("Message sent: %s", info.messageId);
        // Preview only available when sending through an Ethereal account
        console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));

    } catch (error) {
        console.error("Error sending email:", error);
    }
};

module.exports = sendEmail;
