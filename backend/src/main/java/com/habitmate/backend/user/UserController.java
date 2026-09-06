package com.habitmate.backend.user;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    // 전체 회원 조회
    @GetMapping("/api/users")
    public List<User> getUsers() {
        return userService.findAllUsers();
    }

    // 회원 한 명 조회
    @GetMapping("/api/users/{id}")
    public User getUser(@PathVariable Long id) {
        return userService.findUserById(id);
    }
}