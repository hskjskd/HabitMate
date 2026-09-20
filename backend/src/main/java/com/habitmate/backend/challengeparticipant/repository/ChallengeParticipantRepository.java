package com.habitmate.backend.challengeparticipant.repository;

import com.habitmate.backend.challengeparticipant.entity.ChallengeParticipant;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ChallengeParticipantRepository
        extends JpaRepository<ChallengeParticipant, Long> {

    List<ChallengeParticipant> findByChallengeId(Long challengeId);
}