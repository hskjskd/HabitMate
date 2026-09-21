package com.habitmate.backend.user.service;

import com.habitmate.backend.user.entity.User;
import com.habitmate.backend.user.repository.UserRepository;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final BCryptPasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
        this.passwordEncoder = new BCryptPasswordEncoder();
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

    // 회원가입
    public User createUser(String email, String password, String nickname) {

        String encodedPassword = passwordEncoder.encode(password);

        User user = new User(
                email,
                encodedPassword,
                nickname
        );

        return userRepository.save(user);
    }

    // 로그인
    public User login(String email, String password) {

        User user = userRepository.findByEmail(email)
                .orElse(null);

        if (user == null) {
            return null;
        }

        if (!passwordEncoder.matches(password, user.getPasswordHash())) {
            return null;
        }

        return user;
    }

    // 회원 닉네임 수정
    public User updateNickname(Long id, String nickname) {

        User user = userRepository.findById(id)
                .orElse(null);

        if (user == null) {
            return null;
        }

        user.updateNickname(nickname);

        return userRepository.save(user);
    }

    // 회원 삭제 기능
    public void deleteUser(Long id) {

        // id에 해당하는 회원을 DB에서 삭제
        userRepository.deleteById(id);
    }
}