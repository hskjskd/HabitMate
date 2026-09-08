package com.habitmate.backend.record.repository;

import com.habitmate.backend.record.entity.DailyRecord;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DailyRecordRepository extends JpaRepository<DailyRecord, Long> {

}