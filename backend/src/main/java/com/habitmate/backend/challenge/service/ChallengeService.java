package com.habitmate.backend.challenge.service;

import com.habitmate.backend.challenge.entity.Challenge;
import com.habitmate.backend.challenge.repository.ChallengeRepository;
import com.habitmate.backend.challenge.request.CreateChallengeRequest;
import com.habitmate.backend.challenge.request.UpdateChallengeRequest;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ChallengeService {

    private final ChallengeRepository challengeRepository;

    public ChallengeService(ChallengeRepository challengeRepository) {
        this.challengeRepository = challengeRepository;
    }

    // 챌린지 생성
    public Challenge create(CreateChallengeRequest request) {

        Challenge challenge = new Challenge(
                request.getCreatorUserId(),
                request.getTitle(),
                request.getDescription(),
                request.getCategory(),
                request.getIcon(),
                request.getCustomGoal(),
                request.getGoalUnit(),
                request.getPeriod(),
                request.getStartDate(),
                request.getEndDate(),
                request.getMode(),
                request.getReward(),
                request.getPromise(),
                request.getInviteCode()
        );

        return challengeRepository.save(challenge);
    }

    // 챌린지 전체 조회
    public List<Challenge> findAll() {
        return challengeRepository.findAll();
    }

    // 챌린지 하나 조회
    public Challenge findById(Long challengeId) {
        return challengeRepository.findById(challengeId)
                .orElseThrow(() ->
                        new IllegalArgumentException("챌린지를 찾을 수 없습니다."));
    }

    // 챌린지 수정
    public Challenge update(Long challengeId, UpdateChallengeRequest request) {

        Challenge challenge = findById(challengeId);

        challenge.update(
                request.getTitle(),
                request.getDescription(),
                request.getCategory(),
                request.getIcon(),
                request.getCustomGoal(),
                request.getGoalUnit(),
                request.getPeriod(),
                request.getStartDate(),
                request.getEndDate(),
                request.getMode(),
                request.getReward(),
                request.getPromise(),
                request.getStatus()
        );

        return challengeRepository.save(challenge);
    }

    // 챌린지 삭제
    public void delete(Long challengeId) {
        challengeRepository.deleteById(challengeId);
    }
}