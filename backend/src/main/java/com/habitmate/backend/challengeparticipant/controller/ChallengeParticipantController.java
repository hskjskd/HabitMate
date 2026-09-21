package com.habitmate.backend.challengeparticipant.controller;

import com.habitmate.backend.challengeparticipant.entity.ChallengeParticipant;
import com.habitmate.backend.challengeparticipant.request.CreateChallengeParticipantRequest;
import com.habitmate.backend.challengeparticipant.response.ChallengeParticipantResponse;
import com.habitmate.backend.challengeparticipant.service.ChallengeParticipantService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/challenge-participants")
public class ChallengeParticipantController {

    private final ChallengeParticipantService challengeParticipantService;

    public ChallengeParticipantController(
            ChallengeParticipantService challengeParticipantService
    ) {
        this.challengeParticipantService = challengeParticipantService;
    }

    // 참여자 생성
    @PostMapping
    public ChallengeParticipant create(
            @RequestBody CreateChallengeParticipantRequest request
    ) {
        return challengeParticipantService.create(request);
    }

    // 전체 참여자 조회
    @GetMapping
    public List<ChallengeParticipantResponse> findAll() {
        return challengeParticipantService.findAll();
    }

    // 특정 챌린지 참여자 조회
    @GetMapping("/challenge/{challengeId}")
    public List<ChallengeParticipantResponse> findByChallengeId(
            @PathVariable Long challengeId
    ) {
        return challengeParticipantService.findByChallengeId(challengeId);
    }

    // 참여자 한 명 조회
    @GetMapping("/{memberId}")
    public ChallengeParticipantResponse findById(
            @PathVariable Long memberId
    ) {
        return challengeParticipantService.findById(memberId);
    }

    // 참여자 삭제
    @DeleteMapping("/{memberId}")
    public void delete(
            @PathVariable Long memberId
    ) {
        challengeParticipantService.delete(memberId);
    }
}