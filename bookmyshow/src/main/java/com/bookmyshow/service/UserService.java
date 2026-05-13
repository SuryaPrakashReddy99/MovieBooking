package com.bookmyshow.service;

import com.bookmyshow.dto.UserDto;
import com.bookmyshow.entity.User;

import java.util.List;
import java.util.Optional;

public interface UserService {
    List<User> getAllUsers();
    Optional<User> getUserById(Long id);
    Optional<User> getUserByUsername(String username);
    User createUser(UserDto userDto);
    Optional<User> updateUser(Long id, UserDto userDto);
    boolean deleteUser(Long id);
}
