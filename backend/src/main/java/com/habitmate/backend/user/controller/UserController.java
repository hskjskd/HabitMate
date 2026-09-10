package com.habitmate.backend.user.controller;

import com.habitmate.backend.user.request.CreateUserRequest;
import com.habitmate.backend.user.request.UpdateUserRequest;
import com.habitmate.backend.user.entity.User;
import com.habitmate.backend.user.service.UserService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@CrossOrigin(origins = "*")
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

    // 새 회원 생성
    @PostMapping("/api/users")
    public User createUser(@RequestBody CreateUserRequest request) {

        User user = new User(
                request.getEmail(),
                request.getPassword(),
                request.getNickname()
        );

        return userService.saveUser(user);
    }

    // 회원 닉네임 수정
    @PatchMapping("/api/users/{id}")
    public User updateUser(
            @PathVariable Long id,
            @RequestBody UpdateUserRequest request
    ) {
        return userService.updateNickname(id, request.getNickname());
    }

    // 회원 삭제
    @DeleteMapping("/api/users/{id}")
    public void deleteUser(@PathVariable Long id) {
        userService.deleteUser(id);
    }
}