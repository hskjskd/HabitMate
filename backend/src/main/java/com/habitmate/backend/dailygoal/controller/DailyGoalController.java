package com.habitmate.backend.dailygoal.controller;

import com.habitmate.backend.dailygoal.entity.DailyGoal;
import com.habitmate.backend.dailygoal.request.CreateDailyGoalRequest;
import com.habitmate.backend.dailygoal.request.UpdateDailyGoalRequest;
import com.habitmate.backend.dailygoal.service.DailyGoalService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/daily-goals")
@CrossOrigin(origins = "*")
public class DailyGoalController {

    private final DailyGoalService dailyGoalService;

    public DailyGoalController(DailyGoalService dailyGoalService) {
        this.dailyGoalService = dailyGoalService;
    }

    // 전체 목표 조회
    @GetMapping
    public List<DailyGoal> findAllGoals() {
        return dailyGoalService.findAllGoals();
    }

    // 특정 목표 조회
    @GetMapping("/{id}")
    public DailyGoal findGoalById(@PathVariable Long id) {
        return dailyGoalService.findGoalById(id);
    }

    // 새로운 목표 생성
    @PostMapping
    public DailyGoal createGoal(@RequestBody CreateDailyGoalRequest request) {

        DailyGoal dailyGoal = new DailyGoal(
                request.getUserId(),
                request.getGoalDate(),
                request.getName()
        );

        return dailyGoalService.saveGoal(dailyGoal);
    }

    // 목표 완료 여부 수정
    @PatchMapping("/{id}")
    public DailyGoal updateCompleted(
            @PathVariable Long id,
            @RequestBody UpdateDailyGoalRequest request
    ) {
        return dailyGoalService.updateCompleted(
                id,
                request.getCompleted()
        );
    }

    // 목표 삭제
    @DeleteMapping("/{id}")
    public void deleteGoal(@PathVariable Long id) {
        dailyGoalService.deleteGoal(id);
    }
}