package com.aurov.backend.service;

import com.aurov.backend.dto.*;
import com.aurov.backend.entity.*;
import java.util.List;

public interface EmailService {
    void sendCredentialsEmail(String toEmail, String name, String role, String employeeCode, String rawPassword);
    void sendBookingNotification(String toEmail, String customerName, String bookingNumber);
    void sendPaymentSuccessNotification(String toEmail, String customerName, String bookingNumber, String amount);
}
