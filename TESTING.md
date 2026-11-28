# DriveGuard AI - Testing Guide

## Automated validation

- check_environment.bat
- check_system.bat
- python check_project.py
- python check_syntax.py
- python check_database.py
- python check_camera.py

## Functional test cases

| ID | Test case | Expected result |
|---|---|---|
| TC01 | Start application | Dashboard loads |
| TC02 | Open camera | Video stream appears |
| TC03 | Update driver profile | Profile is updated |
| TC04 | View alert history | Alert records appear |
| TC05 | Enable GPS with permission | Location appears |
| TC06 | Export PDF | Report is generated |
| TC07 | Disable evidence capture | No new images saved |
| TC08 | Enable evidence with consent | Eligible evidence saved |

## Safety and privacy

- Perform tests while stationary.
- Obtain consent before recording images.
- Keep private images and GPS records outside Git.

## Test results

Record actual results after executing each test.
