package com.FogMode.Fog_Mode_backend.entities;

import lombok.Data;
import software.amazon.awssdk.enhanced.dynamodb.mapper.annotations.DynamoDbAttribute;
import software.amazon.awssdk.enhanced.dynamodb.mapper.annotations.DynamoDbBean;
import software.amazon.awssdk.enhanced.dynamodb.mapper.annotations.DynamoDbPartitionKey;

import java.time.Instant;

@Data
@DynamoDbBean
public class Trips {

    private String tripId;

    // Who
    private String userPhone;
    private String userName;

    // The journey
    private String fromStation;
    private String toStation;
    private String trainName;
    private Instant startedAt;
    private int durationMinutes;
    private Instant scheduledArrival;

    // Status
    private String status;
    private String riskState;

    @DynamoDbPartitionKey
    @DynamoDbAttribute("trip_id")
    public String getTripId() {
        return tripId;
    }
}