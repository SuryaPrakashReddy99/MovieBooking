package com.bookmyshow.dto;

public class BookingDto {
    private Long id;
    private Long showId;
    private Long userId;
    private int seatCount;
    private String bookingReference;

    public BookingDto() {}

    public BookingDto(Long id, Long showId, Long userId, int seatCount, String bookingReference) {
        this.id = id;
        this.showId = showId;
        this.userId = userId;
        this.seatCount = seatCount;
        this.bookingReference = bookingReference;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getShowId() { return showId; }
    public void setShowId(Long showId) { this.showId = showId; }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public int getSeatCount() { return seatCount; }
    public void setSeatCount(int seatCount) { this.seatCount = seatCount; }

    public String getBookingReference() { return bookingReference; }
    public void setBookingReference(String bookingReference) { this.bookingReference = bookingReference; }
}
