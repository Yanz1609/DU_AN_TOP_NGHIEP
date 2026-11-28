
/* DriveGuard AI - Editable Driver Profile */

document.addEventListener("DOMContentLoaded", () => {
    const STORAGE_KEY = "driveguard_driver_profile_v1";

    const fields = [
        ["name", "Họ và tên", "driverName", "text"],
        ["code", "Mã tài xế", "driverCode", "text"],
        ["gender", "Giới tính", "driverGender", "text"],
        ["birth", "Năm sinh", "driverBirth", "number"],
        ["phone", "Số điện thoại", "driverPhone", "tel"],
        ["license", "Giấy phép lái xe", "driverLicense", "text"],
        ["plate", "Biển số xe", "driverPlate", "text"],
        ["route", "Tuyến hoạt động", "driverRoute", "text"]
    ];

    const defaults = {
        name: "Nguyễn Văn A",
        code: "TX001",
        gender: "Nam",
        birth: "2003",
        phone: "0901 234 567",
        license: "B2",
        plate: "43A-123.45",
        route: "Đà Nẵng - Hội An"
    };

    const card = document.getElementById("driverProfileCard");
    if (!card) return;

    let profile = { ...defaults };

    try {
        const saved = JSON.parse(
            localStorage.getItem(STORAGE_KEY) || "null"
        );

        if (saved && typeof saved === "object" && !Array.isArray(saved)) {
            for (const [key] of fields) {
                if (typeof saved[key] === "string") {
                    profile[key] = saved[key];
                }
            }
        }
    } catch (error) {
        console.warn("Không đọc được hồ sơ đã lưu:", error);
    }

    function renderProfile() {
        for (const [key, , elementId] of fields) {
            const element = document.getElementById(elementId);
            if (!element) continue;

            element.textContent = key === "code"
                ? "Mã tài xế: " + profile[key]
                : profile[key];
        }

        const avatar = card.querySelector(".driver-avatar");
        if (avatar) {
            avatar.textContent = profile.name
                .split(/\s+/)
                .filter(Boolean)
                .map(word => word[0])
                .slice(-2)
                .join("")
                .toUpperCase() || "TX";
        }
    }

    // Tạo nút chỉnh sửa
    const header = card.querySelector(".driver-profile-header");
    if (!header) return;

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.className = "driver-edit-btn";
    editButton.textContent = "✎ Chỉnh sửa";
    header.appendChild(editButton);

    // Tạo hộp thoại chỉnh sửa
    const overlay = document.createElement("div");
    overlay.className = "driver-profile-modal";
    overlay.hidden = true;

    const dialog = document.createElement("div");
    dialog.className = "driver-profile-dialog";
    dialog.setAttribute("role", "dialog");
    dialog.setAttribute("aria-modal", "true");
    dialog.setAttribute("aria-label", "Chỉnh sửa hồ sơ tài xế");

    const heading = document.createElement("h3");
    heading.textContent = "Chỉnh sửa hồ sơ tài xế";
    dialog.appendChild(heading);

    const form = document.createElement("form");
    form.className = "driver-profile-form";

    const inputs = {};

    for (const [key, labelText, , type] of fields) {
        const label = document.createElement("label");
        label.textContent = labelText;

        const input = document.createElement("input");
        input.name = key;
        input.type = type;
        input.required = true;
        input.maxLength = 100;
        input.autocomplete = "off";

        if (key === "birth") {
            input.min = "1900";
            input.max = String(new Date().getFullYear());
        }

        label.appendChild(input);
        form.appendChild(label);
        inputs[key] = input;
    }

    const actions = document.createElement("div");
    actions.className = "driver-profile-form-actions";

    const cancel = document.createElement("button");
    cancel.type = "button";
    cancel.className = "driver-cancel-btn";
    cancel.textContent = "Hủy";

    const save = document.createElement("button");
    save.type = "submit";
    save.className = "driver-save-btn";
    save.textContent = "Lưu thay đổi";

    actions.append(cancel, save);
    form.appendChild(actions);
    dialog.appendChild(form);
    overlay.appendChild(dialog);
    document.body.appendChild(overlay);

    function closeModal() {
        overlay.hidden = true;
        document.body.style.overflow = "";
        editButton.focus();
    }

    editButton.addEventListener("click", () => {
        for (const [key] of fields) {
            inputs[key].value = profile[key] || "";
        }

        overlay.hidden = false;
        document.body.style.overflow = "hidden";
        inputs.name.focus();
    });

    cancel.addEventListener("click", closeModal);

    overlay.addEventListener("click", event => {
        if (event.target === overlay) closeModal();
    });

    overlay.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeModal();
        }
    });

    form.addEventListener("submit", event => {
        event.preventDefault();

        const updated = {};

        for (const [key] of fields) {
            updated[key] = inputs[key].value.trim();

            if (!updated[key]) {
                inputs[key].focus();
                return;
            }
        }

        const year = Number(updated.birth);
        const currentYear = new Date().getFullYear();

        if (year < 1900 || year > currentYear) {
            alert("Năm sinh không hợp lệ.");
            inputs.birth.focus();
            return;
        }

        try {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(updated)
            );

            profile = updated;
            renderProfile();
            closeModal();

            alert("Đã lưu hồ sơ tài xế!");
        } catch (error) {
            alert("Không thể lưu hồ sơ trong trình duyệt.");
            console.error(error);
        }
    });

    renderProfile();
});
