package com.schoolms.dto.request;

import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class TeacherRequest {

    @Size(max = 50, message = "Employee number must not exceed 50 characters")
    private String employeeNo;

    private List<String> subjects;

    @Size(max = 1000, message = "Bio must not exceed 1000 characters")
    private String bio;

    @Size(max = 20, message = "Contact must not exceed 20 characters")
    private String contact;
}
