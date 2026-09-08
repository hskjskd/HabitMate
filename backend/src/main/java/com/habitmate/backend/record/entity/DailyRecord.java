package com.habitmate.backend.record.entity;

import jakarta.persistence.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "daily_records")
public class DailyRecord {

    // 기록 번호 (PK)
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "record_id")
    private Long recordId;

    // 회원 번호
    @Column(name = "user_id")
    private Long userId;

    // 기록 날짜
    @Column(name = "record_date")
    private LocalDate recordDate;

    // 체중
    @Column(name = "weight")
    private BigDecimal weight;

    // 컨디션
    @Column(name = "condition")
    private Short condition;

    // 메모
    @Column(name = "memo")
    private String memo;

    // 생성 시간
    @Column(name = "created_at")
    private LocalDateTime createdAt;


    // 기본 생성자
    public DailyRecord() {
    }


    // 기록 생성할 때 사용하는 생성자
    public DailyRecord(
            Long userId,
            LocalDate recordDate,
            BigDecimal weight,
            Short condition,
            String memo
    ) {
        this.userId = userId;
        this.recordDate = recordDate;
        this.weight = weight;
        this.condition = condition;
        this.memo = memo;
        this.createdAt = LocalDateTime.now();
    }


    // Getter
    public Long getRecordId() {
        return recordId;
    }

    public Long getUserId() {
        return userId;
    }

    public LocalDate getRecordDate() {
        return recordDate;
    }

    public BigDecimal getWeight() {
        return weight;
    }

    public Short getCondition() {
        return condition;
    }

    public String getMemo() {
        return memo;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    // 일일 기록 수정
    public void updateRecord(
            BigDecimal weight,
            Short condition,
            String memo
    ) {
        this.weight = weight;
        this.condition = condition;
        this.memo = memo;
    }
}