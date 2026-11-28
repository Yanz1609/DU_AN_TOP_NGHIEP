# DriveGuard AI - Troubleshooting

## Python environment

Run check_environment.bat to validate Python and dependencies.

## Camera unavailable

- Stop other applications using the camera.
- Stop the DriveGuard application.
- Run python check_camera.py.
- Check Windows camera permissions.

## Database errors

Run python check_database.py to validate SQLite integrity.

## Evidence images missing

- Check DRIVEGUARD_SAVE_EVIDENCE.
- Enable capture only with driver consent.
- Restart the application after changing the environment variable.
- Existing alerts may not contain evidence images.

## Python syntax errors

Run python check_syntax.py.

## System validation

Run check_system.bat to validate the main project components.

## Safe testing

Test the application while stationary.
Keep private images and GPS records outside Git.
