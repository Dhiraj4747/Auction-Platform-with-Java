package com.example.Auth_User.client;

import com.example.Auth_User.dto.UserDto;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;

@FeignClient(
        name = "register-user",
        url = "http://localhost:8081"

)
public interface RUserFeingClient {

    @GetMapping("/users/userid/{userId}")
    UserDto getUserByUserId(
            @PathVariable("userId") String userId

    );

    @PutMapping("/users/userid/{userId}/password")
    String updatePassword(
            @PathVariable("userId") String UserId,
            @RequestBody String newPassword
    );
}
