package com.habitmate.backend.challengerecord.controller;

import com.habitmate.backend.challengerecord.entity.ChallengeRecord;
import com.habitmate.backend.challengerecord.request.CreateChallengeRecordRequest;
import com.habitmate.backend.challengerecord.service.ChallengeRecordService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/challenge-records")
@CrossOrigin(origins = "http://127.0.0.1:5500")
public class ChallengeRecordController {

    private final ChallengeRecordService challengeRecordService;

    public ChallengeRecordController(
            ChallengeRecordService challengeRecordService
    ) {
        this.challengeRecordService = challengeRecordService;
    }

    // 인증 기록 생성
    @PostMapping
    public ChallengeRecord create(
            @RequestBody CreateChallengeRecordRequest request
    ) {
        return challengeRecordService.create(request);
    }

    // 전체 인증 기록 조회
    @GetMapping
    public List<ChallengeRecord> findAll() {
        return challengeRecordService.findAll();
    }

    // 특정 참여자의 인증 기록 조회
    @GetMapping("/member/{memberId}")
    public List<ChallengeRecord> findByMemberId(
            @PathVariable Long memberId
    ) {
        return challengeRecordService.findByMemberId(memberId);
    }

    // 인증 기록 한 개 조회
    @GetMapping("/{checkRecordId}")
    public ChallengeRecord findById(
            @PathVariable Long checkRecordId
    ) {
        return challengeRecordService.findById(checkRecordId);
    }

    // 인증 기록 삭제
    @DeleteMapping("/{checkRecordId}")
    public void delete(
            @PathVariable Long checkRecordId
    ) {
        challengeRecordService.delete(checkRecordId);
    }
}