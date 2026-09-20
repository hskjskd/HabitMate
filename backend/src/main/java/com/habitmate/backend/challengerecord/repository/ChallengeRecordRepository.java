package com.habitmate.backend.challengerecord.repository;

import com.habitmate.backend.challengerecord.entity.ChallengeRecord;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ChallengeRecordRepository
        extends JpaRepository<ChallengeRecord, Long> {

    List<ChallengeRecord> findByMemberId(Long memberId);
}