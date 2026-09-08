package com.habitmate.backend.record.request;

import java.math.BigDecimal;

public class UpdateDailyRecordRequest {

    // 체중
    private BigDecimal weight;

    // 컨디션
    private Short condition;

    // 메모
    private String memo;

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