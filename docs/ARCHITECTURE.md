# DriveGuard AI - System Architecture

## Overview

DriveGuard AI is a driver monitoring prototype with
camera-based detection, alerts, GPS and reporting.

## Main components

| Component | Responsibility |
|---|---|
| app.py | Web application |
| main.py | Driver detection logic |
| camera_stream.py | Camera stream processing |
| database.py | SQLite data management |
| evidence_reports.py | Evidence and reports |
| location_bridge.py | Location integration |
| templates/ | Web interface templates |
| static/ | CSS and JavaScript |
| models/ | AI model resources |

## Conceptual data flow

Camera -> AI Detection -> Alert Processing
Alert Processing -> SQLite Database
Alert Processing -> Evidence Storage
GPS -> Location Integration
Database and Evidence -> Reports

## Design objectives

- Driver monitoring
- Local data management
- Evidence reporting
- Privacy protection
- Maintainable architecture

## Limitations

The system is a prototype and must not replace safe driving.
