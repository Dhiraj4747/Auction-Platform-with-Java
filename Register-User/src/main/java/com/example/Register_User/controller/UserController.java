package com.example.Register_User.controller;

import com.example.Register_User.entity.User;
import com.example.Register_User.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/add")
    public ResponseEntity<User> CreateUser(@RequestBody User user){
        return ResponseEntity.ok(
                userService.CreateUser(user)
        );
    }

    @GetMapping("/all")
    public List<User> getAllUser(){
        return userService.getAllUser();
    }

    @GetMapping("/{id}")
    public User getUserById(@PathVariable Long id){
        return userService.getUserById(id);
    }

    @GetMapping("/userid/{userId}")
    public ResponseEntity<User> getByUserId(@PathVariable String userId) {

        User user = userService.getByUserId(userId);

        if (user == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(user);
    }

    @PutMapping("/userid/{userId}/password")
    public ResponseEntity<String> updatePassword(
            @PathVariable String userId,
            @RequestBody String newPassword
    ){
        userService.updatePassword(userId,newPassword);
        return ResponseEntity.ok("Password Updated");
    }
}
