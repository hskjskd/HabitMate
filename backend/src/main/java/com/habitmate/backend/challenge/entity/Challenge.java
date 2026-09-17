package com.habitmate.backend.challenge.entity;

import jakarta.persistence.*;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "challenges")
public class Challenge {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "challenge_id")
    private Long challengeId;

    @Column(name = "creator_user_id", nullable = false)
    private Long creatorUserId;

    @Column(nullable = false, length = 100)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(nullable = false, length = 20)
    private String category;

    @Column(nullable = false, length = 20)
    private String icon;

    @Column(name = "custom_goal", length = 100)
    private String customGoal;

    @Column(name = "goal_unit", length = 20)
    private String goalUnit;

    @Column(nullable = false)
    private Integer period;

    @Column(name = "start_date", nullable = false)
    private LocalDate startDate;

    @Column(name = "end_date", nullable = false)
    private LocalDate endDate;

    @Column(nullable = false, length = 20)
    private String mode;

    @Column(length = 100)
    private String reward;

    @Column(length = 100)
    private String promise;

    @Column(name = "invite_code", unique = true, length = 20)
    private String inviteCode;

    @Column(nullable = false, length = 20)
    private String status;

    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;

    @Column(name = "deleted_at")
    private LocalDateTime deletedAt;

    protected Challenge() {
    }

    public Challenge(
            Long creatorUserId,
            String title,
            String description,
            String category,
            String icon,
            String customGoal,
            String goalUnit,
            Integer period,
            LocalDate startDate,
            LocalDate endDate,
            String mode,
            String reward,
            String promise,
            String inviteCode
    ) {
        this.creatorUserId = creatorUserId;
        this.title = title;
        this.description = description;
        this.category = category;
        this.icon = icon;
        this.customGoal = customGoal;
        this.goalUnit = goalUnit;
        this.period = period;
        this.startDate = startDate;
        this.endDate = endDate;
        this.mode = mode;
        this.reward = reward;
        this.promise = promise;
        this.inviteCode = inviteCode;
        this.status = "ongoing";
        this.createdAt = LocalDateTime.now();
    }

    // 챌린지 수정
    public void update(
            String title,
            String description,
            String category,
            String icon,
            String customGoal,
            String goalUnit,
            Integer period,
            LocalDate startDate,
            LocalDate endDate,
            String mode,
            String reward,
            String promise,
            String status
    ) {
        this.title = title;
        this.description = description;
        this.category = category;
        this.icon = icon;
        this.customGoal = customGoal;
        this.goalUnit = goalUnit;
        this.period = period;
        this.startDate = startDate;
        this.endDate = endDate;
        this.mode = mode;
        this.reward = reward;
        this.promise = promise;
        this.status = status;
    }

    public Long getChallengeId() {
        return challengeId;
    }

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

    public String getStatus() {
        return status;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public LocalDateTime getDeletedAt() {
        return deletedAt;
    }
}