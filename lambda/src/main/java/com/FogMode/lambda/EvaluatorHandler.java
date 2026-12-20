
package com.FogMode.lambda;

import com.amazonaws.services.lambda.runtime.Context;
import com.amazonaws.services.lambda.runtime.RequestHandler;
import software.amazon.awssdk.enhanced.dynamodb.DynamoDbEnhancedClient;
import software.amazon.awssdk.enhanced.dynamodb.DynamoDbTable;
import software.amazon.awssdk.enhanced.dynamodb.TableSchema;
import software.amazon.awssdk.regions.Region;
import software.amazon.awssdk.services.dynamodb.DynamoDbClient;
import software.amazon.awssdk.services.sns.SnsClient;
import software.amazon.awssdk.services.sns.model.PublishRequest;

import java.time.Duration;
import java.time.Instant;
import java.util.List;
import java.util.Map;

public class EvaluatorHandler implements RequestHandler<Map<String, Object>, String> {

    private static final String TOPIC_ARN =
            "arn:aws:sns:ap-southeast-2:168853138681:fogmode-alerts";

    private final DynamoDbTable<Trip> table;
    private final SnsClient sns;

    public EvaluatorHandler() {
        DynamoDbClient client = DynamoDbClient.builder()
                .region(Region.AP_SOUTHEAST_2)
                .build();

        DynamoDbEnhancedClient enhanced = DynamoDbEnhancedClient.builder()
                .dynamoDbClient(client)
                .build();

        this.table = enhanced.table("Trips", TableSchema.fromBean(Trip.class));

        this.sns = SnsClient.builder()
                .region(Region.AP_SOUTHEAST_2)
                .build();
    }

    @Override
    public String handleRequest(Map<String, Object> event, Context context) {

        List<Trip> all = table.scan().items().stream().toList();
        int checked = 0;
        int notifications = 0;

        for (Trip trip : all) {

            if (!"RUNNING".equals(trip.getStatus())) continue;
            if (trip.getConnectionDeparture() == null) continue;
            if (trip.getScheduledArrival() == null) continue;

            String previousRisk = trip.getRiskState();

            Instant expectedArrival = trip.getScheduledArrival()
                    .plusSeconds(trip.getTotalDelayMinutes() * 60L);

            long spare = Duration.between(
                    expectedArrival,
                    trip.getConnectionDeparture()
            ).toMinutes();

            String newRisk;

            if (spare >= trip.getWalkMaxMinutes()) {
                newRisk = "ON_TIME";
            } else if (spare >= trip.getWalkMinMinutes()) {
                newRisk = "DELAY";
            } else {
                newRisk = "LIKELY_MISSED";
            }

            trip.setSpareMinutes((int) spare);
            trip.setRiskState(newRisk);

            table.updateItem(r -> r.item(trip).ignoreNulls(true));

            checked++;

            context.getLogger().log(
                    "Trip " + trip.getTripId()
                            + " spare=" + spare
                            + " status=" + newRisk
            );

            boolean riskIncreased =
                    ("ON_TIME".equals(previousRisk) &&
                            ("DELAY".equals(newRisk) ||
                                    "LIKELY_MISSED".equals(newRisk)))
                            ||
                            ("DELAY".equals(previousRisk) &&
                                    "LIKELY_MISSED".equals(newRisk));

            if (riskIncreased) {

                String message =
                        "Hello " + trip.getUserName() + ",\n\n"
                                + "Your Fog Mode journey connection is at risk.\n"
                                + "Connecting train: " + trip.getConnectionTrainName() + "\n"
                                + "Remaining connection time: " + spare + " minutes.\n"
                                + "Current risk: " + newRisk + "\n\n"
                                + "Please prepare for your transfer.\n\n"
                                + "Fog Mode";

                sns.publish(PublishRequest.builder()
                        .topicArn(TOPIC_ARN)
                        .subject("Fog Mode - Connection Risk Alert")
                        .message(message)
                        .build());

                notifications++;

                context.getLogger().log(
                        "SNS notification sent for trip " + trip.getTripId()
                );
            }
        }

        return "checked=" + checked + ", notifications=" + notifications;
    }
}
