package com.example.Auth_User.service;

import com.example.Auth_User.client.RUserFeingClient;
import com.example.Auth_User.dto.ChangePasswordRequest;
import com.example.Auth_User.dto.LoginRequest;
import com.example.Auth_User.dto.UserDto;
import com.example.Auth_User.util.JwtUtil;
import org.springframework.stereotype.Service;
import feign.FeignException;

@Service
public class AuthService {

    private final RUserFeingClient rUserFeingClient;

    private final JwtUtil jwtUtil;

    public AuthService(RUserFeingClient rUserFeingClient, JwtUtil jwtUtil) {
        this.rUserFeingClient = rUserFeingClient;
        this.jwtUtil =jwtUtil;
    }

    public String ChangePassword(ChangePasswordRequest request){

        UserDto user = rUserFeingClient.getUserByUserId(request.getUserId());

        if(user == null){
            return "User not found";
        }

        if(!user.getPassword().equals(request.getOldPassword())){
            return "Old Password Is Incorrect";
        }

        rUserFeingClient.updatePassword(
                request.getUserId(),
                request.getNewPassword()
        );


        return "Password Change Successfully";
    }
    public String Login(LoginRequest request) {

        UserDto user;

        try {
            user = rUserFeingClient.getUserByUserId(request.getUserId());
        } catch (FeignException.NotFound e) {
            return "User not found";
        }

        if (!user.getPassword().equals(request.getPassword())) {
            return "Invalid Password";
        }

        String token = jwtUtil.generateToken(user.getUserId());

        return token;
    }

}
