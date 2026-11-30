package com.nazir20.sql_optimizer.dto.response;

import com.nazir20.sql_optimizer.enums.IssueConfidence;
import com.nazir20.sql_optimizer.enums.IssueSeverity;
import lombok.Data;

@Data
public class SqlIssueDTO {

    private IssueSeverity severity;

    private String title;

    private String description;

    private IssueConfidence confidence;
}
