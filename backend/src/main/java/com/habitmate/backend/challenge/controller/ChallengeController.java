package com.habitmate.backend.challenge.controller;

import com.habitmate.backend.challenge.entity.Challenge;
import com.habitmate.backend.challenge.request.CreateChallengeRequest;
import com.habitmate.backend.challenge.request.UpdateChallengeRequest;
import com.habitmate.backend.challenge.service.ChallengeService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/challenges")
@CrossOrigin(origins = "http://127.0.0.1:5500")
public class ChallengeController {

    private final ChallengeService challengeService;

    public ChallengeController(ChallengeService challengeService) {
        this.challengeService = challengeService;
    }

    // 챌린지 생성
    @PostMapping
    public Challenge create(@RequestBody CreateChallengeRequest request) {
        return challengeService.create(request);
    }

    // 챌린지 전체 조회
    @GetMapping
    public List<Challenge> findAll() {
        return challengeService.findAll();
    }

    // 챌린지 하나 조회
    @GetMapping("/{challengeId}")
    public Challenge findById(@PathVariable Long challengeId) {
        return challengeService.findById(challengeId);
    }

    // 챌린지 수정
    @PatchMapping("/{challengeId}")
    public Challenge update(
            @PathVariable Long challengeId,
            @RequestBody UpdateChallengeRequest request
    ) {
        return challengeService.update(challengeId, request);
    }

    // 챌린지 삭제
    @DeleteMapping("/{challengeId}")
    public void delete(@PathVariable Long challengeId) {
        challengeService.delete(challengeId);
    }
}