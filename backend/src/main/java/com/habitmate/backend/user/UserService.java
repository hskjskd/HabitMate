package com.habitmate.backend.user;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // 전체 회원 조회
    public List<User> findAllUsers() {
        return userRepository.findAll();
    }

    // 회원 한 명 조회
    public User findUserById(Long id) {
        return userRepository.findById(id)
                .orElse(null);
    }

    // 회원 저장
    public User saveUser(User user) {
        return userRepository.save(user);
    }
}