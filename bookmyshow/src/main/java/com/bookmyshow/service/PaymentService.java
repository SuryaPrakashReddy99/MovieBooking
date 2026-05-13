package com.bookmyshow.service;

import com.bookmyshow.dto.PaymentDto;
import com.bookmyshow.entity.Payment;

import java.util.List;
import java.util.Optional;

public interface PaymentService {
    List<Payment> getAllPayments();
    Optional<Payment> getPaymentById(Long id);
    Optional<Payment> getPaymentByBookingId(Long bookingId);
    Payment createPayment(PaymentDto paymentDto);
    Optional<Payment> updatePaymentStatus(Long id, String status);
}
