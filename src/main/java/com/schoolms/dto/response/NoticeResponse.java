package com.schoolms.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class NoticeResponse {

    private Long id;
    private String title;
    private String body;
    private String targetRole;
    private LocalDateTime publishDate;
    private Long createdBy;
    private String creatorName;
    private LocalDateTime createdAt;
}
