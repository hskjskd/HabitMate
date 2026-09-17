package com.habitmate.backend.challenge.request;

import java.time.LocalDate;

public class CreateChallengeRequest {

    private Long creatorUserId;
    private String title;
    private String description;
    private String category;
    private String icon;
    private String customGoal;
    private String goalUnit;
    private Integer period;
    private LocalDate startDate;
    private LocalDate endDate;
    private String mode;
    private String reward;
    private String promise;
    private String inviteCode;

    public Long getCreatorUserId() {
        return creatorUserId;
    }

    public String getTitle() {
        return title;
    }

    public String getDescription() {
        return description;
    }

    public String getCategory() {
        return category;
    }

    public String getIcon() {
        return icon;
    }

    public String getCustomGoal() {
        return customGoal;
    }

    public String getGoalUnit() {
        return goalUnit;
    }

    public Integer getPeriod() {
        return period;
    }

    public LocalDate getStartDate() {
        return startDate;
    }

    public LocalDate getEndDate() {
        return endDate;
    }

    public String getMode() {
        return mode;
    }

    public String getReward() {
        return reward;
    }

    public String getPromise() {
        return promise;
    }

    public String getInviteCode() {
        return inviteCode;
    }
}