package com.bookmyshow.service;

import com.bookmyshow.dto.BookingDto;
import com.bookmyshow.entity.Booking;
import com.bookmyshow.repository.BookingRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class BookingServiceImpl implements BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    @Override
    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    @Override
    public Optional<Booking> getBookingById(Long id) {
        return bookingRepository.findById(id);
    }

    @Override
    public Booking createBooking(BookingDto bookingDto) {
        Booking booking = new Booking();
        booking.setSeatNumber(bookingDto.getSeatCount());
        booking.setBookingTime(LocalDateTime.now());
        booking.setStatus(Booking.BookingStatus.CONFIRMED);
        return bookingRepository.save(booking);
    }

    @Override
    public Optional<Booking> updateBooking(Long id, BookingDto bookingDto) {
        return bookingRepository.findById(id).map(existing -> {
            existing.setSeatNumber(bookingDto.getSeatCount());
            return bookingRepository.save(existing);
        });
    }

    @Override
    public boolean deleteBooking(Long id) {
        if (!bookingRepository.existsById(id)) {
            return false;
        }
        bookingRepository.deleteById(id);
        return true;
    }
}
