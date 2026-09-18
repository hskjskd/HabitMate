package com.habitmate.backend.dailygoal.service;

import com.habitmate.backend.dailygoal.entity.DailyGoal;
import com.habitmate.backend.dailygoal.repository.DailyGoalRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DailyGoalService {

    private final DailyGoalRepository dailyGoalRepository;

    public DailyGoalService(DailyGoalRepository dailyGoalRepository) {
        this.dailyGoalRepository = dailyGoalRepository;
    }

    // 전체 목표 조회
    public List<DailyGoal> findAllGoals() {
        return dailyGoalRepository.findAll();
    }

    // 특정 목표 조회
    public DailyGoal findGoalById(Long id) {
        return dailyGoalRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("목표를 찾을 수 없습니다."));
    }

    // 새로운 목표 저장
    public DailyGoal saveGoal(DailyGoal dailyGoal) {
        return dailyGoalRepository.save(dailyGoal);
    }

    // 목표 완료 여부 수정
    public DailyGoal updateCompleted(Long id, Boolean completed) {

        DailyGoal dailyGoal = dailyGoalRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("목표를 찾을 수 없습니다."));

        dailyGoal.updateCompleted(completed);

        return dailyGoalRepository.save(dailyGoal);
    }

    // 목표 삭제
    public void deleteGoal(Long id) {
        dailyGoalRepository.deleteById(id);
    }
}