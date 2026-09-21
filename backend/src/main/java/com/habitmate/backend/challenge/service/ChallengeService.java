package com.habitmate.backend.challenge.service;

import com.habitmate.backend.challenge.entity.Challenge;
import com.habitmate.backend.challenge.repository.ChallengeRepository;
import com.habitmate.backend.challenge.request.CreateChallengeRequest;
import com.habitmate.backend.challenge.request.UpdateChallengeRequest;

import com.habitmate.backend.challengeparticipant.entity.ChallengeParticipant;
import com.habitmate.backend.challengeparticipant.repository.ChallengeParticipantRepository;

import com.habitmate.backend.challengerecord.entity.ChallengeRecord;
import com.habitmate.backend.challengerecord.repository.ChallengeRecordRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ChallengeService {

    private final ChallengeRepository challengeRepository;

    private final ChallengeParticipantRepository challengeParticipantRepository;

    private final ChallengeRecordRepository challengeRecordRepository;

    public ChallengeService(
            ChallengeRepository challengeRepository,
            ChallengeParticipantRepository challengeParticipantRepository,
            ChallengeRecordRepository challengeRecordRepository
    ) {
        this.challengeRepository = challengeRepository;
        this.challengeParticipantRepository = challengeParticipantRepository;
        this.challengeRecordRepository = challengeRecordRepository;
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
    @Transactional
    public void delete(Long challengeId) {

        List<ChallengeParticipant> participants =
                challengeParticipantRepository.findByChallengeId(challengeId);

        for (ChallengeParticipant participant : participants) {

            List<ChallengeRecord> records =
                    challengeRecordRepository.findByMemberId(
                            participant.getMemberId()
                    );

            challengeRecordRepository.deleteAll(records);
        }

        challengeParticipantRepository.deleteAll(participants);

        challengeRepository.deleteById(challengeId);
    }
}