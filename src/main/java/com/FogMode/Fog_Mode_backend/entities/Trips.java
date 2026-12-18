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
    private Instant scheduledDeparture;
    private Instant scheduledArrival;
    private Instant startedAt;
    private int durationMinutes;

    // The connection (fixed at trip start)
    private String connectionStation;
    private String connectionTrainName;
    private String connectionToStation;
    private Instant connectionDeparture;
    private String fromPlatform;
    private String toPlatform;
    private int walkMinMinutes;
    private int walkMaxMinutes;

    // From the user
    private int totalDelayMinutes;
    private Instant lastUpdateAt;

    // Check-ins
    private String pendingPrompt;
    private Instant promptSentAt;
    private boolean nudgeSent;
    private boolean arrivalNotified;

    // Calculated by the Lambda
    private int spareMinutes;
    private String riskState;
    private String status;

    @DynamoDbPartitionKey
    @DynamoDbAttribute("trip_id")
    public String getTripId() {
        return tripId;
    }
}