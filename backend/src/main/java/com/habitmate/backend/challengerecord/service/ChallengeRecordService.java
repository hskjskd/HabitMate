package com.habitmate.backend.challengerecord.service;

import com.habitmate.backend.challengerecord.entity.ChallengeRecord;
import com.habitmate.backend.challengerecord.repository.ChallengeRecordRepository;
import com.habitmate.backend.challengerecord.request.CreateChallengeRecordRequest;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ChallengeRecordService {

    private final ChallengeRecordRepository challengeRecordRepository;

    public ChallengeRecordService(
            ChallengeRecordRepository challengeRecordRepository
    ) {
        this.challengeRecordRepository = challengeRecordRepository;
    }

    // 인증 기록 생성
    public ChallengeRecord create(
            CreateChallengeRecordRequest request
    ) {
        ChallengeRecord record = new ChallengeRecord(
                request.getMemberId(),
                request.getRecordDate(),
                request.getSuccess(),
                request.getCheckType(),
                request.getCheckText(),
                request.getPhotoUrl()
        );

        return challengeRecordRepository.save(record);
    }

    // 전체 인증 기록 조회
    public List<ChallengeRecord> findAll() {
        return challengeRecordRepository.findAll();
    }

    // 인증 기록 한 개 조회
    public ChallengeRecord findById(Long checkRecordId) {
        return challengeRecordRepository.findById(checkRecordId)
                .orElseThrow();
    }

    // 특정 참여자의 인증 기록 조회
    public List<ChallengeRecord> findByMemberId(Long memberId) {
        return challengeRecordRepository.findByMemberId(memberId);
    }

    // 인증 기록 삭제
    public void delete(Long checkRecordId) {
        challengeRecordRepository.deleteById(checkRecordId);
    }
}