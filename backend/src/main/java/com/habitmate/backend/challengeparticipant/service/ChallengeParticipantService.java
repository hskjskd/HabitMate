package com.habitmate.backend.challengeparticipant.service;

import com.habitmate.backend.challengeparticipant.entity.ChallengeParticipant;
import com.habitmate.backend.challengeparticipant.repository.ChallengeParticipantRepository;
import com.habitmate.backend.challengeparticipant.request.CreateChallengeParticipantRequest;
import com.habitmate.backend.challengeparticipant.response.ChallengeParticipantResponse;
import com.habitmate.backend.user.entity.User;
import com.habitmate.backend.user.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ChallengeParticipantService {

    private final ChallengeParticipantRepository challengeParticipantRepository;
    private final UserRepository userRepository;

    public ChallengeParticipantService(
            ChallengeParticipantRepository challengeParticipantRepository,
            UserRepository userRepository
    ) {
        this.challengeParticipantRepository = challengeParticipantRepository;
        this.userRepository = userRepository;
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
    public List<ChallengeParticipantResponse> findAll() {
        return challengeParticipantRepository.findAll()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    // 참여자 한 명 조회
    public ChallengeParticipantResponse findById(Long memberId) {
        ChallengeParticipant participant =
                challengeParticipantRepository.findById(memberId)
                        .orElseThrow();

        return toResponse(participant);
    }

    // 특정 챌린지 참여자 조회
    public List<ChallengeParticipantResponse> findByChallengeId(Long challengeId) {
        return challengeParticipantRepository.findByChallengeId(challengeId)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    // 참여자 응답 변환
    private ChallengeParticipantResponse toResponse(
            ChallengeParticipant participant
    ) {
        User user = userRepository.findById(participant.getUserId())
                .orElseThrow();

        return new ChallengeParticipantResponse(
                participant,
                user.getNickname()
        );
    }

    // 참여자 삭제
    public void delete(Long memberId) {
        challengeParticipantRepository.deleteById(memberId);
    }
}