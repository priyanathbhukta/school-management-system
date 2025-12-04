package com.schoolms.entity;

import jakarta.persistence.*;
import lombok.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;

/**
 * Junction table for many-to-many relationship between teachers and classes
 */
@Entity
@Table(name = "teacher_class_assignment",
    indexes = {
        @Index(name = "idx_tca_teacher", columnList = "teacher_id"),
        @Index(name = "idx_tca_class", columnList = "class_id")
    },
    uniqueConstraints = {
        @UniqueConstraint(columnNames = {"teacher_id", "class_id"})
    }
)
@EntityListeners(AuditingEntityListener.class)
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TeacherClassAssignment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, name = "teacher_id")
    private Long teacherId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "teacher_id", insertable = false, updatable = false)
    private Teacher teacher;

    @Column(nullable = false, name = "class_id")
    private Long classId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "class_id", insertable = false, updatable = false)
    private Class classEntity;

    @CreatedDate
    @Column(nullable = false, updatable = false, name = "assigned_at")
    private LocalDateTime assignedAt;
}
