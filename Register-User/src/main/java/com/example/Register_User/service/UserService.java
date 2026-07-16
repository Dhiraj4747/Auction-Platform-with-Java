package com.example.Register_User.service;

import com.example.Register_User.entity.User;
import com.example.Register_User.repository.UserRepository;

import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Random;

@Service
public class UserService {



    private final UserRepository userRepository;
    private final EmailService emailService;
//    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository, EmailService emailService) {
        this.userRepository = userRepository;
        this.emailService = emailService;
    }

    public User CreateUser(User user){
        user.setCreatedAt(LocalDateTime.now());
        user.setActive(true);

        String generatepassword = generatePassword();
        user.setPassword(generatepassword);

        User savedUser = userRepository.save(user);

        savedUser.setUserId("US" + (1000 + savedUser.getId()));

        savedUser = userRepository.save(savedUser);
        emailService.sendRegistrationEmail(
                savedUser.getEmail(),
                savedUser.getUserId(),
                generatepassword
        );

        return savedUser;

    }


    private String generatePassword() {

        String chars =
                "ABCDEFGHIJKLMNOPQRSTUVWXYZ" +
                        "abcdefghijklmnopqrstuvwxyz" +
                        "0123456789";

        StringBuilder password = new StringBuilder();

        Random random = new Random();

        for (int i = 0; i < 8; i++) {
            password.append(
                    chars.charAt(
                            random.nextInt(chars.length())
                    )
            );
        }

        return password.toString();
    }

    public List<User> getAllUser(){
        return userRepository.findAll();
    }

    public User getUserById(Long id){
        return userRepository.findById(id)
                .orElseThrow(()->new RuntimeException("User Id is not Present"));

    }

    public User getByUserId(String userId) {
        return userRepository.findByUserId(userId)
                .orElse(null);
    }

    public void updatePassword(String userId, String newPassword){
        User user = userRepository.findByUserId(userId)
                .orElseThrow(()-> new RuntimeException("User Id does not exist"));

        user.setPassword(newPassword);
        userRepository.save(user);
    }
}
