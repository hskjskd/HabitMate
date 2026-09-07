package com.habitmate.backend.user.request;

public class CreateUserRequest {

    private String email;
    private String password;
    private String nickname;

    public String getEmail() {
        return email;
    }

    public String getPassword() {
        return password;
    }

    public String getNickname() {
        return nickname;
    }
}