# DriveGuard AI - API Documentation

## Evidence endpoints

### GET /api/evidence/<alert_id>

Request an evidence image associated with an alert.

### DELETE /api/evidence/<alert_id>

Request deletion of evidence associated with an alert.

## Configuration

DRIVEGUARD_SAVE_EVIDENCE controls evidence capture.

DRIVEGUARD_RETENTION_DAYS configures evidence retention.

## Privacy requirements

- Obtain consent before collecting driver images.
- Restrict access to private evidence.
- Do not expose personal GPS information publicly.

## Testing

Validate endpoints using local test data.
Check the implementation for exact response formats.
