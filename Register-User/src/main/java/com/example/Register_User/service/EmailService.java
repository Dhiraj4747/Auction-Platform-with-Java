package com.example.Register_User.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Value("${spring.mail.username}")
    private String fromEmail;

    private  final JavaMailSender mailSender;

    public EmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    public void sendRegistrationEmail(
            String toEmail,
            String userId,
            String password
    ){
        SimpleMailMessage message = new SimpleMailMessage();

        message.setFrom(fromEmail);   // Add this line
        message.setTo(toEmail);
        message.setSubject("Registration Successfull");

        message.setText(
                "Welcome!\n\n" +
                        "Your User ID: " + userId + "\n" +
                        "Your Password: " + password + "\n\n" +
                        "Please change your password after first login."
        );
        System.out.println("Sending email from: " + fromEmail);
        mailSender.send(message);
    }
}
