package com.habitmate.backend.challengeparticipant.request;

import java.math.BigDecimal;

public class CreateChallengeParticipantRequest {

    private Long challengeId;
    private Long userId;
    private String role;
    private BigDecimal personalGoal;
    private String goalUnit;

    public Long getChallengeId() {
        return challengeId;
    }

    public Long getUserId() {
        return userId;
    }

    public String getRole() {
        return role;
    }

    public BigDecimal getPersonalGoal() {
        return personalGoal;
    }

    public String getGoalUnit() {
        return goalUnit;
    }
}