package com.example.taskmanager.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    public void sendTaskEmail(String toEmail, String staffName, String taskDesc, String deadline) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom("taskify@college.edu");
        message.setTo(toEmail);
        message.setSubject("New Academic Task Assigned: " + taskDesc);
        message.setText("Dear " + staffName + ",\n\n" +
                "You have been assigned a new task.\n" +
                "Task: " + taskDesc + "\n" +
                "Deadline: " + deadline + "\n\n" +
                "Please complete it on time.\n\n" +
                "Regards,\nStaff Portal Admin");

        mailSender.send(message);
    }
}