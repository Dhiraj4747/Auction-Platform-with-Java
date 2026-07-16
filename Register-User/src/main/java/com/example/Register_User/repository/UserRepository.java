package com.example.Register_User.repository;

import com.example.Register_User.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User,Long> {
    Optional<User> findTopByOrderByIdDesc();
    Optional<User> findByUserId(String userId);

}
