package com.mindguard.backend.repository;

import com.mindguard.backend.model.CalendarEntry;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.Optional;

public interface CalendarEntryRepository extends JpaRepository<CalendarEntry, Long> {
    Optional<CalendarEntry> findByUsernameAndDate(String username, LocalDate date);
}
