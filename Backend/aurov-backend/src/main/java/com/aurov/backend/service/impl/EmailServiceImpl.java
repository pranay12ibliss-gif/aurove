// package com.aurov.backend.service.impl;

// import com.aurov.backend.service.EmailService;
// import lombok.RequiredArgsConstructor;
// import lombok.extern.slf4j.Slf4j;
// import org.springframework.beans.factory.annotation.Value;
// import org.springframework.mail.SimpleMailMessage;
// import org.springframework.mail.javamail.JavaMailSender;
// import org.springframework.stereotype.Service;
// import org.springframework.util.StringUtils;

// @Slf4j
// @Service
// @RequiredArgsConstructor
// public class EmailServiceImpl implements EmailService {
//     private final JavaMailSender mailSender;

//     @Value("${spring.mail.username:}")
//     private String from;

//     @Override
//     public void sendCredentialsEmail(String toEmail, String name, String role, String employeeCode, String rawPassword) {
//         String body = "Hello " + name + ",

// " +
//                 "Your Aurov Real Estate login credentials are created.

// " +
//                 "Name: " + name + "
// " +
//                 "Role: " + role + "
// " +
//                 "Employee Code: " + employeeCode + "
// " +
//                 "Login Email: " + toEmail + "
// " +
//                 "Temporary Password: " + rawPassword + "

// " +
//                 "Login to the Aurov app and change your password if your admin enables password reset.

// " +
//                 "Regards,
// Aurov Real Estate";
//         send(toEmail, "Aurov Real Estate Login Credentials", body);
//     }

//     @Override
//     public void sendBookingNotification(String toEmail, String customerName, String bookingNumber) {
//         send(toEmail, "New Booking Request - " + bookingNumber, "New booking request received from " + customerName + ". Booking No: " + bookingNumber);
//     }

//     @Override
//     public void sendPaymentSuccessNotification(String toEmail, String customerName, String bookingNumber, String amount) {
//         send(toEmail, "Payment Verified - " + bookingNumber, "Payment verified for " + customerName + ". Booking No: " + bookingNumber + ". Amount: ₹" + amount);
//     }

//     private void send(String to, String subject, String body) {
//         if (!StringUtils.hasText(to) || !StringUtils.hasText(from)) {
//             log.warn("Mail skipped. Configure MAIL_USERNAME and MAIL_PASSWORD. to={}, subject={}", to, subject);
//             return;
//         }
//         try {
//             SimpleMailMessage msg = new SimpleMailMessage();
//             msg.setFrom(from);
//             msg.setTo(to);
//             msg.setSubject(subject);
//             msg.setText(body);
//             mailSender.send(msg);
//         } catch (Exception ex) {
//             log.warn("Email failed to {}: {}", to, ex.getMessage());
//         }
//     }
// }



package com.aurov.backend.service.impl;

import com.aurov.backend.service.EmailService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

@Slf4j
@Service
@RequiredArgsConstructor
public class EmailServiceImpl implements EmailService {

    private final JavaMailSender mailSender;

    @Value("${spring.mail.username:}")
    private String from;

    @Override
    public void sendCredentialsEmail(String toEmail, String name, String role, String employeeCode, String rawPassword) {
        String body =
                "Hello " + name + ",\n\n" +
                "Your Aurov Real Estate login credentials are created.\n\n" +
                "Name: " + name + "\n" +
                "Role: " + role + "\n" +
                "Employee Code: " + employeeCode + "\n" +
                "Login Email: " + toEmail + "\n" +
                "Temporary Password: " + rawPassword + "\n\n" +
                "Login to the Aurov app and change your password if your admin enables password reset.\n\n" +
                "Regards,\n" +
                "Aurov Real Estate";

        send(toEmail, "Aurov Real Estate Login Credentials", body);
    }

    @Override
    public void sendBookingNotification(String toEmail, String customerName, String bookingNumber) {
        String body =
                "New booking request received from " + customerName + ".\n" +
                "Booking No: " + bookingNumber;

        send(toEmail, "New Booking Request - " + bookingNumber, body);
    }

    @Override
    public void sendPaymentSuccessNotification(String toEmail, String customerName, String bookingNumber, String amount) {
        String body =
                "Payment verified for " + customerName + ".\n" +
                "Booking No: " + bookingNumber + ".\n" +
                "Amount: ₹" + amount;

        send(toEmail, "Payment Verified - " + bookingNumber, body);
    }

    private void send(String to, String subject, String body) {
        if (!StringUtils.hasText(to) || !StringUtils.hasText(from)) {
            log.warn("Mail skipped. Configure MAIL_USERNAME and MAIL_PASSWORD. to={}, subject={}", to, subject);
            return;
        }

        try {
            SimpleMailMessage msg = new SimpleMailMessage();
            msg.setFrom(from);
            msg.setTo(to);
            msg.setSubject(subject);
            msg.setText(body);
            mailSender.send(msg);
        } catch (Exception ex) {
            log.warn("Email failed to {}: {}", to, ex.getMessage());
        }
    }
}