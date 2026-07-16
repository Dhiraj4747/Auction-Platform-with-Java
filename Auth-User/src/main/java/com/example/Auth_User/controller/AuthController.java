package com.example.Auth_User.controller;

import com.example.Auth_User.dto.ChangePasswordRequest;
import com.example.Auth_User.dto.LoginRequest;
import com.example.Auth_User.service.AuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/change-password")
    public ResponseEntity<String> changePassword(
            @RequestBody ChangePasswordRequest request
            ){
        return ResponseEntity.ok(
                authService.ChangePassword(request)
        );
    }

    @PostMapping("/login")
    public ResponseEntity<String> login(@RequestBody LoginRequest request) {

        String result = authService.Login(request);

        if ("User not found".equals(result)) {
            return ResponseEntity.status(404).body(result);
        }

        if ("Invalid Password".equals(result)) {
            return ResponseEntity.status(401).body(result);
        }

        return ResponseEntity.ok(result);
    }
}
