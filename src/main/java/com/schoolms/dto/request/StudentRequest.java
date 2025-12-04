package com.schoolms.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class StudentRequest {

    @NotBlank(message = "Admission number is required")
    @Size(max = 50, message = "Admission number must not exceed 50 characters")
    private String admissionNo;

    private Long classId;

    @Size(max = 10, message = "Section must not exceed 10 characters")
    private String section;

    private LocalDate dob;

    @Size(max = 20, message = "Parent contact must not exceed 20 characters")
    private String parentContact;
}
