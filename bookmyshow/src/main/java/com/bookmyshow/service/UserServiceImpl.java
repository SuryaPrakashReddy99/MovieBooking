package com.bookmyshow.service;

import com.bookmyshow.dto.UserDto;
import com.bookmyshow.entity.User;
import com.bookmyshow.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class UserServiceImpl implements UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    @Override
    public Optional<User> getUserById(Long id) {
        return userRepository.findById(id);
    }

    @Override
    public Optional<User> getUserByUsername(String username) {
        return userRepository.findByUsername(username);
    }

    @Override
    public User createUser(UserDto userDto) {
        if (userRepository.existsByUsername(userDto.getUsername())) {
            throw new RuntimeException("Username already exists: " + userDto.getUsername());
        }
        User user = new User();
        user.setUsername(userDto.getUsername());
        user.setPassword(passwordEncoder.encode(userDto.getPassword()));
        if (userDto.getEmail() != null) user.setEmail(userDto.getEmail());
        String roleStr = userDto.getRole() != null ? userDto.getRole().toUpperCase() : "USER";
        user.setRole(User.Role.valueOf(roleStr));
        return userRepository.save(user);
    }

    @Override
    public Optional<User> updateUser(Long id, UserDto userDto) {
        return userRepository.findById(id).map(existing -> {
            if (userDto.getUsername() != null) existing.setUsername(userDto.getUsername());
            if (userDto.getPassword() != null) existing.setPassword(passwordEncoder.encode(userDto.getPassword()));
            if (userDto.getRole() != null) existing.setRole(User.Role.valueOf(userDto.getRole().toUpperCase()));
            return userRepository.save(existing);
        });
    }

    @Override
    public boolean deleteUser(Long id) {
        if (!userRepository.existsById(id)) {
            return false;
        }
        userRepository.deleteById(id);
        return true;
    }
}
