package com.schoolms.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SubmissionResponse {

    private Long id;
    private Long assignmentId;
    private String assignmentTitle;
    private Long studentId;
    private String studentName;
    private String submissionText;
    private String submissionFileUrl;
    private LocalDateTime submittedAt;
    private BigDecimal grade;
    private String feedback;
    private Long gradedBy;
    private String graderName;
    private LocalDateTime gradedAt;
    private LocalDateTime createdAt;
}
