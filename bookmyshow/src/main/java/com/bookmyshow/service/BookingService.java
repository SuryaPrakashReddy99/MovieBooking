package com.bookmyshow.service;

import com.bookmyshow.dto.BookingDto;
import com.bookmyshow.entity.Booking;
import java.util.List;
import java.util.Optional;

public interface BookingService {
    List<Booking> getAllBookings();
    Optional<Booking> getBookingById(Long id);
    Booking createBooking(BookingDto bookingDto);
    Optional<Booking> updateBooking(Long id, BookingDto bookingDto);
    boolean deleteBooking(Long id);
}
