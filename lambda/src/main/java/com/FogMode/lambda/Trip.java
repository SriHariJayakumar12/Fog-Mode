package com.FogMode.lambda;

import lombok.Data;
import software.amazon.awssdk.enhanced.dynamodb.mapper.annotations.DynamoDbAttribute;
import software.amazon.awssdk.enhanced.dynamodb.mapper.annotations.DynamoDbBean;
import software.amazon.awssdk.enhanced.dynamodb.mapper.annotations.DynamoDbPartitionKey;

import java.time.Instant;

@Data
@DynamoDbBean
public class Trip {

    private String tripId;

    private String userPhone;
    private String userName;

    private String fromStation;
    private String toStation;
    private String trainName;
    private Instant scheduledDeparture;
    private Instant scheduledArrival;
    private Instant startedAt;
    private int durationMinutes;

    private String connectionStation;
    private String connectionTrainName;
    private String connectionToStation;
    private Instant connectionDeparture;
    private String fromPlatform;
    private String toPlatform;
    private int walkMinMinutes;
    private int walkMaxMinutes;

    private int totalDelayMinutes;
    private Instant lastUpdateAt;

    private String pendingPrompt;
    private Instant promptSentAt;
    private boolean nudgeSent;
    private boolean arrivalNotified;

    private int spareMinutes;
    private String riskState;
    private String status;

    @DynamoDbPartitionKey
    @DynamoDbAttribute("trip_id")
    public String getTripId() {
        return tripId;
    }
}