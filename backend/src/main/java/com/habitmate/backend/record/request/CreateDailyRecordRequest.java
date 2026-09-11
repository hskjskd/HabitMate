package com.habitmate.backend.record.request;

import java.math.BigDecimal;
import java.time.LocalDate;

public class CreateDailyRecordRequest {

    // 회원 번호
    private Long userId;

    // 기록 날짜
    private LocalDate recordDate;

    // 체중
    private BigDecimal weight;

    // 컨디션
    private Short condition;

    // 메모
    private String memo;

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
}