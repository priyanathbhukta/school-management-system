package com.schoolms.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.SQLDelete;
import org.hibernate.annotations.Where;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;

@Entity
@Table(name = "classes", 
    indexes = {
        @Index(name = "idx_classes_grade_section", columnList = "grade, section")
    },
    uniqueConstraints = {
        @UniqueConstraint(columnNames = {"grade", "section", "academic_term"})
    }
)
@EntityListeners(AuditingEntityListener.class)
@SQLDelete(sql = "UPDATE classes SET deleted = true WHERE id = ?")
@Where(clause = "deleted = false")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Class {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String name;

    @Column(nullable = false, length = 20)
    private String grade;

    @Column(nullable = false, length = 10)
    private String section;

    @Column(name = "academic_term", length = 50)
    private String academicTerm;

    @Column(nullable = false)
    @Builder.Default
    private Boolean deleted = false;

    @CreatedDate
    @Column(nullable = false, updatable = false, name = "created_at")
    private LocalDateTime createdAt;

    @LastModifiedDate
    @Column(nullable = false, name = "updated_at")
    private LocalDateTime updatedAt;
}
