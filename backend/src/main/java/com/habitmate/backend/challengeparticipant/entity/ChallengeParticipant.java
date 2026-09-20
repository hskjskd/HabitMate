package com.habitmate.backend.challengeparticipant.entity;

import jakarta.persistence.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "challenge_participants")
public class ChallengeParticipant {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "member_id")
    private Long memberId;

    @Column(name = "challenge_id")
    private Long challengeId;

    @Column(name = "user_id")
    private Long userId;

    @Column(name = "role")
    private String role;

    @Column(name = "personal_goal")
    private BigDecimal personalGoal;

    @Column(name = "goal_unit")
    private String goalUnit;

    @Column(name = "joined_at")
    private LocalDateTime joinedAt;

    public ChallengeParticipant() {
    }

    public ChallengeParticipant(
            Long challengeId,
            Long userId,
            String role,
            BigDecimal personalGoal,
            String goalUnit
    ) {
        this.challengeId = challengeId;
        this.userId = userId;
        this.role = role;
        this.personalGoal = personalGoal;
        this.goalUnit = goalUnit;
        this.joinedAt = LocalDateTime.now();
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