package com.bookmyshow.dto;

import java.time.LocalDateTime;

public class PaymentDto {
    private Long id;
    private Long bookingId;
    private Double amount;
    private LocalDateTime paymentTime;
    private String status;

    public PaymentDto() {}

    public PaymentDto(Long id, Long bookingId, Double amount,
                      LocalDateTime paymentTime, String status) {
        this.id = id;
        this.bookingId = bookingId;
        this.amount = amount;
        this.paymentTime = paymentTime;
        this.status = status;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getBookingId() { return bookingId; }
    public void setBookingId(Long bookingId) { this.bookingId = bookingId; }

    public Double getAmount() { return amount; }
    public void setAmount(Double amount) { this.amount = amount; }

    public LocalDateTime getPaymentTime() { return paymentTime; }
    public void setPaymentTime(LocalDateTime paymentTime) { this.paymentTime = paymentTime; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}
