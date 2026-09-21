package com.habitmate.backend.user.controller;

import com.habitmate.backend.user.request.CreateUserRequest;
import com.habitmate.backend.user.request.LoginRequest;
import com.habitmate.backend.user.request.UpdateUserRequest;
import com.habitmate.backend.user.entity.User;
import com.habitmate.backend.user.service.UserService;
import jakarta.servlet.http.HttpSession;
import org.springframework.web.bind.annotation.*;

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

    // 새 회원 생성
    @PostMapping("/api/users")
    public User createUser(@RequestBody CreateUserRequest request) {

        return userService.createUser(
                request.getEmail(),
                request.getPassword(),
                request.getNickname()
        );
    }

    // 로그인
    @PostMapping("/api/login")
    public User login(
            @RequestBody LoginRequest request,
            HttpSession session
    ) {

        User user = userService.login(
                request.getEmail(),
                request.getPassword()
        );

        if (user == null) {
            return null;
        }

        session.setAttribute("userId", user.getUserId());

        return user;
    }

    // 현재 로그인한 사용자 조회
    @GetMapping("/api/me")
    public User getCurrentUser(HttpSession session) {

        Long userId = (Long) session.getAttribute("userId");

        if (userId == null) {
            return null;
        }

        return userService.findUserById(userId);
    }

    // 로그아웃
    @PostMapping("/api/logout")
    public void logout(HttpSession session) {

        session.invalidate();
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