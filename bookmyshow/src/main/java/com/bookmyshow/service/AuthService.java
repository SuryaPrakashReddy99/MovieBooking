package com.bookmyshow.service;

import com.bookmyshow.dto.AuthDto;

public interface AuthService {
    AuthDto.AuthResponse login(AuthDto.LoginRequest loginRequest);
    AuthDto.AuthResponse register(AuthDto.RegisterRequest registerRequest);
}
