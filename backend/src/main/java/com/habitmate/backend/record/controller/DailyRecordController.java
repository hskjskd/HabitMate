package com.habitmate.backend.record.controller;

import com.habitmate.backend.record.entity.DailyRecord;
import com.habitmate.backend.record.request.CreateDailyRecordRequest;
import com.habitmate.backend.record.request.UpdateDailyRecordRequest;
import com.habitmate.backend.record.service.DailyRecordService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/records")
public class DailyRecordController {

    private final DailyRecordService dailyRecordService;

    public DailyRecordController(DailyRecordService dailyRecordService) {
        this.dailyRecordService = dailyRecordService;
    }

    // 전체 일일 기록 조회
    @GetMapping
    public List<DailyRecord> getRecords() {
        return dailyRecordService.findAllRecords();
    }

    // 일일 기록 한 개 조회
    @GetMapping("/{id}")
    public DailyRecord getRecord(@PathVariable Long id) {
        return dailyRecordService.findRecordById(id);
    }

    // 새 일일 기록 생성
    @PostMapping
    public DailyRecord createRecord(
            @RequestBody CreateDailyRecordRequest request
    ) {
        DailyRecord record = new DailyRecord(
                request.getUserId(),
                request.getRecordDate(),
                request.getWeight(),
                request.getCondition(),
                request.getMemo()
        );

        return dailyRecordService.saveRecord(record);
    }

    // 일일 기록 수정
    @PatchMapping("/{id}")
    public DailyRecord updateRecord(
            @PathVariable Long id,
            @RequestBody UpdateDailyRecordRequest request
    ) {
        return dailyRecordService.updateRecord(
                id,
                request.getWeight(),
                request.getCondition(),
                request.getMemo()
        );
    }

    // 일일 기록 삭제
    @DeleteMapping("/{id}")
    public void deleteRecord(@PathVariable Long id) {
        dailyRecordService.deleteRecord(id);
    }
}