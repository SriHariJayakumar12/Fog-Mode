package com.FogMode.Fog_Mode_backend.controller;

import com.FogMode.Fog_Mode_backend.service.SnsService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {

    private final SnsService snsService;

    public NotificationController(SnsService snsService) {
        this.snsService = snsService;
    }

    @PostMapping("/send")
    public String sendNotification(
            @RequestParam String subject,
            @RequestParam String message) {

        String messageId =
                snsService.sendNotification(subject, message);

        return "Notification sent successfully. Message ID: " + messageId;
    }
}