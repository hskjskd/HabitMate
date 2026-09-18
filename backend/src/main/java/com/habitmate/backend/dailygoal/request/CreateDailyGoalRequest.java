package com.habitmate.backend.dailygoal.request;

import java.time.LocalDate;

public class CreateDailyGoalRequest {

    private Long userId;
    private LocalDate goalDate;
    private String name;

    public Long getUserId() {
        return userId;
    }

    public LocalDate getGoalDate() {
        return goalDate;
    }

    public String getName() {
        return name;
    }
}