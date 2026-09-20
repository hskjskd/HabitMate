package com.habitmate.backend.challengerecord.entity;

import jakarta.persistence.*;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "challenge_records")
public class ChallengeRecord {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "check_record_id")
    private Long checkRecordId;

    @Column(name = "member_id")
    private Long memberId;

    @Column(name = "record_date")
    private LocalDate recordDate;

    @Column(name = "success")
    private Boolean success;

    @Column(name = "check_type")
    private String checkType;

    @Column(name = "check_text")
    private String checkText;

    @Column(name = "photo_url")
    private String photoUrl;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    public ChallengeRecord() {
    }

    public ChallengeRecord(
            Long memberId,
            LocalDate recordDate,
            Boolean success,
            String checkType,
            String checkText,
            String photoUrl
    ) {
        this.memberId = memberId;
        this.recordDate = recordDate;
        this.success = success;
        this.checkType = checkType;
        this.checkText = checkText;
        this.photoUrl = photoUrl;
        this.createdAt = LocalDateTime.now();
    }

    public Long getCheckRecordId() {
        return checkRecordId;
    }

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

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
}