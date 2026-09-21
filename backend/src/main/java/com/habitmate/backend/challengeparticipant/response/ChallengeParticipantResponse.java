package com.habitmate.backend.challengeparticipant.response;

import com.habitmate.backend.challengeparticipant.entity.ChallengeParticipant;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public class ChallengeParticipantResponse {

    private Long memberId;
    private Long challengeId;
    private Long userId;
    private String nickname;
    private String role;
    private BigDecimal personalGoal;
    private String goalUnit;
    private LocalDateTime joinedAt;

    public ChallengeParticipantResponse(
            ChallengeParticipant participant,
            String nickname
    ) {
        this.memberId = participant.getMemberId();
        this.challengeId = participant.getChallengeId();
        this.userId = participant.getUserId();
        this.nickname = nickname;
        this.role = participant.getRole();
        this.personalGoal = participant.getPersonalGoal();
        this.goalUnit = participant.getGoalUnit();
        this.joinedAt = participant.getJoinedAt();
    }

    public Long getMemberId() {
        return memberId;
    }

    public Long getChallengeId() {
        return challengeId;
    }

    public Long getUserId() {
        return userId;
    }

    public String getNickname() {
        return nickname;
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

    public LocalDateTime getJoinedAt() {
        return joinedAt;
    }
}