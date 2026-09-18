package com.habitmate.backend.dailygoal.entity;

import jakarta.persistence.*;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "daily_goals")
public class DailyGoal {

    // 목표 번호 (PK)
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "goal_id")
    private Long goalId;

    // 회원 번호
    @Column(name = "user_id")
    private Long userId;

    // 목표 날짜
    @Column(name = "goal_date")
    private LocalDate goalDate;

    // 목표 이름
    @Column(name = "name")
    private String name;

    // 완료 여부
    @Column(name = "completed")
    private Boolean completed;

    // 생성 시간
    @Column(name = "created_at")
    private LocalDateTime createdAt;

    // 기본 생성자
    public DailyGoal() {
    }

    // 목표 생성할 때 사용하는 생성자
    public DailyGoal(
            Long userId,
            LocalDate goalDate,
            String name
    )
    {
        this.userId = userId;
        this.goalDate = goalDate;
        this.name = name;
        this.completed = false;
        this.createdAt = LocalDateTime.now();
    }
    // Getter
    public Long getGoalId() {
        return goalId;
    }

    public Long getUserId() {
        return userId;
    }

    public LocalDate getGoalDate() {
        return goalDate;
    }

    public String getName() {
        return name;
    }

    public Boolean getCompleted() {
        return completed;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
    // 목표 완료 여부 수정
    public void updateCompleted(Boolean completed) {
        this.completed = completed;
    }
}