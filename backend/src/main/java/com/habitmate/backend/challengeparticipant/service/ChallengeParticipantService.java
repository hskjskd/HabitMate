package com.habitmate.backend.challengeparticipant.service;

import com.habitmate.backend.challengeparticipant.entity.ChallengeParticipant;
import com.habitmate.backend.challengeparticipant.repository.ChallengeParticipantRepository;
import com.habitmate.backend.challengeparticipant.request.CreateChallengeParticipantRequest;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ChallengeParticipantService {

    private final ChallengeParticipantRepository challengeParticipantRepository;

    public ChallengeParticipantService(
            ChallengeParticipantRepository challengeParticipantRepository
    ) {
        this.challengeParticipantRepository = challengeParticipantRepository;
    }

    // 참여자 생성
    public ChallengeParticipant create(
            CreateChallengeParticipantRequest request
    ) {
        ChallengeParticipant participant = new ChallengeParticipant(
                request.getChallengeId(),
                request.getUserId(),
                request.getRole(),
                request.getPersonalGoal(),
                request.getGoalUnit()
        );

        return challengeParticipantRepository.save(participant);
    }

    // 전체 참여자 조회
    public List<ChallengeParticipant> findAll() {
        return challengeParticipantRepository.findAll();
    }

    // 참여자 한 명 조회
    public ChallengeParticipant findById(Long memberId) {
        return challengeParticipantRepository.findById(memberId)
                .orElseThrow();
    }

    // 특정 챌린지 참여자 조회
    public List<ChallengeParticipant> findByChallengeId(Long challengeId) {
        return challengeParticipantRepository.findByChallengeId(challengeId);
    }

    // 참여자 삭제
    public void delete(Long memberId) {
        challengeParticipantRepository.deleteById(memberId);
    }
}