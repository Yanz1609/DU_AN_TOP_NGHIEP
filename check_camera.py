import cv2

camera = cv2.VideoCapture(0)

try:
    if not camera.isOpened():
        raise SystemExit("ERROR: Cannot open camera.")

    success, frame = camera.read()

    if not success or frame is None:
        raise SystemExit("ERROR: Cannot read camera frame.")

    height, width = frame.shape[:2]

    print("Camera: OK")
    print(f"Resolution: {width}x{height}")
    print("Camera validation completed.")

finally:
    camera.release()
