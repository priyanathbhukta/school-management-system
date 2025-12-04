package com.schoolms.repository;

import com.schoolms.entity.Assignment;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AssignmentRepository extends JpaRepository<Assignment, Long> {
    Page<Assignment> findByClassId(Long classId, Pageable pageable);
    Page<Assignment> findByCreatedBy(Long teacherId, Pageable pageable);
}
