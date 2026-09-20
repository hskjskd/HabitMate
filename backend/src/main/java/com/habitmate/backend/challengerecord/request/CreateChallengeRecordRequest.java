package com.habitmate.backend.challengerecord.request;

import java.time.LocalDate;

public class CreateChallengeRecordRequest {

    private Long memberId;
    private LocalDate recordDate;
    private Boolean success;
    private String checkType;
    private String checkText;
    private String photoUrl;

    public Long getMemberId() {
        return memberId;
    }

    public LocalDate getRecordDate() {
        return recordDate;
    }

    public Boolean getSuccess() {
        return success;
    }

    public String getCheckType() {
        return checkType;
    }

    public String getCheckText() {
        return checkText;
    }

    public String getPhotoUrl() {
        return photoUrl;
    }
}